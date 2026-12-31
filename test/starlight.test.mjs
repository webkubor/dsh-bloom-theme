import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

// Ambience contract, asserted on computed styles:
// starlight exists only in dark; light uses themed glass backdrops; presets are CSS-only.

const { outputFiles } = await build({
  stdin: {
    contents: `import './test/slot-fixture.mjs';
      import * as React from 'react';
      import { createBloomComponents } from './src/ui.ts';
      import { buildSparkles, createStars } from './src/starlight.ts';
      import { starFrame, starPaint, visibleStars } from './src/starfield.ts';
      import { GLASS_CSS } from './src/css/glass.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      import { initAmbience, writeAmbience, readAmbience, clearAmbience } from './src/ambience.ts';
      const { Decorations } = createBloomComponents(React, () => () => {});
      const layerState = () => {
        const el = document.getElementById('dsh-bloom-sparkles');
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        const stars = visibleStars(createStars(), document.body.dataset.bloomAmbienceDark);
        const shown = c => stars.filter(star => star.cluster === c).length;
        return { display: cs.display, width: r.width, height: r.height, pe: cs.pointerEvents, bg: cs.backgroundImage,
          position: cs.position, tr: shown('s-tr'), bl: shown('s-bl'), amb: shown('s-amb') };
      };
      // Lit pixels, read after the canvas had time to repaint.
      const lit = async () => {
        await new Promise(done => setTimeout(done, 120));
        const canvas = document.querySelector('.dsh-bloom-starfield');
        if (!canvas.clientWidth) return 0;
        const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
        let count = 0;
        for (let i = 3; i < data.length; i += 4) if (data[i] > 24) count++;
        return count;
      };
      const pixels = () => document.querySelector('.dsh-bloom-starfield').toDataURL();
      window.fixture = { createStars, starFrame, starPaint, visibleStars, lit, pixels, mount: () => window.fixtureSlots.inject('shell.overlay', () => window.fixtureSlots.register({name:'shell.overlay', id:'dsh-bloom-theme.decorations', order:-100}, Decorations)), buildSparkles, GLASS_CSS, BACKGROUND_CSS, COMPONENT_CSS, initAmbience, writeAmbience, readAmbience, clearAmbience, layerState };`,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
})
test.after(() => browser.close())

async function setup(t, dark) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 800 } })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.setContent(`<!doctype html><html><body data-bloom-variant="mist"${dark ? ' data-ds-dark-theme' : ''}></body></html>`)
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    const st = document.createElement('style')
    st.textContent = window.fixture.GLASS_CSS + window.fixture.BACKGROUND_CSS
    document.head.appendChild(st)
    window.fixture.mount()
  })
  return page
}

test('starlight is dark-only and never shows in light mode, whatever the presets', async t => {
  const page = await setup(t, false)
  const states = await page.evaluate(() => {
    return ['diagonal', 'galaxy', 'corner', 'off'].map(p => { document.body.setAttribute('data-bloom-ambience-dark', p); return window.fixture.layerState().display })
  })
  assert.deepEqual(states, ['none', 'none', 'none', 'none'])
})

test('dark presets change geometry and particle clusters; layer never covers content', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(() => {
    const out = { initial: window.fixture.layerState() }
    for (const p of ['diagonal', 'galaxy', 'matrix', 'corner', 'off']) { document.body.setAttribute('data-bloom-ambience-dark', p); out[p] = window.fixture.layerState() }
    return out
  })
  assert.equal(r.initial.display, 'block', 'default preset shows starlight')
  assert.equal(r.initial.width, 360, 'default dark preset keeps the v0.26.0 corner box')
  assert.equal(r.initial.height, 220)
  for (const k of ['diagonal', 'galaxy']) {
    assert.equal(r[k].display, 'block'); assert.equal(r[k].width, 1200); assert.equal(r[k].height, 800)
    assert.equal(r[k].pe, 'none'); assert.equal(r[k].bg, 'none'); assert.equal(r[k].position, 'fixed')
  }
  assert.ok(r.diagonal.bl > 0 && r.diagonal.amb === 0, 'diagonal = top-right nebula + bottom-left dust')
  assert.ok(r.galaxy.amb > 0 && r.galaxy.bl > 0, 'galaxy adds ambient dust')
  assert.equal(r.corner.width, 360); assert.equal(r.corner.height, 220)
  assert.ok(r.corner.tr > 0 && r.corner.bl === 0 && r.corner.amb === 0)
  assert.equal(r.matrix.display, 'none')
  assert.equal(r.off.display, 'none')
})

test('dark stars keep the v0.26.0 look: white points and palette-tinted points', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(() => {
    const f = window.fixture, stars = f.createStars()
    const white = stars.find(star => !star.tint), tint = stars.find(star => star.tint)
    const paint = (star, accent) => f.starPaint(star, false, { accent, second: '#0f0', third: '#00f' })
    return { white: paint(white, '#b63d73').fill, pink: paint(tint, '#b63d73').fill, blue: paint(tint, '#297cb5').fill,
      parses: CSS.supports('color', paint(tint, '#b63d73').fill) }
  })
  assert.equal(r.white, '#fff')
  assert.notEqual(r.pink, r.blue)
  assert.ok(r.parses)
})

test('dark presets share the base backdrop, while off removes the background', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.fixture.COMPONENT_CSS
    document.head.append(style)
    return ['corner', 'diagonal', 'galaxy', 'off'].map(p => {
      document.body.setAttribute('data-bloom-ambience-dark', p)
      return getComputedStyle(document.body, '::before').backgroundImage
    })
  })
  assert.equal(new Set(r.slice(0, 3)).size, 1)
  assert.equal(r[3], 'none')
})

test('reduced motion keeps dark stars visible and static; motion off hides them', async t => {
  const page = await setup(t, true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const r = await page.evaluate(async () => {
    const lit = await window.fixture.lit(), before = window.fixture.pixels()
    await new Promise(done => setTimeout(done, 200))
    const still = window.fixture.pixels() === before
    document.body.dataset.bloomMotion = 'off'
    const both = await window.fixture.lit()
    return { lit, still, both }
  })
  assert.ok(r.lit > 0); assert.ok(r.still); assert.ok(r.both > 0, 'the system preference keeps still stars')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  assert.equal(await page.evaluate(() => window.fixture.lit()), 0, 'motion off alone hides them')
})

test('a hidden starfield is released at once, and a new pixel ratio re-renders it', async t => {
  const page = await setup(t, true)
  const cdp = await page.context().newCDPSession(page)
  await page.evaluate(() => document.body.setAttribute('data-bloom-ambience-dark', 'galaxy'))
  await page.evaluate(() => window.fixture.lit())
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 800, deviceScaleFactor: 2, mobile: false })
  await page.evaluate(() => window.fixture.lit())
  assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-starfield').width), 2400)
  assert.equal(await page.evaluate(async () => {
    document.body.removeAttribute('data-ds-dark-theme')
    await window.fixture.lit()
    const canvas = document.querySelector('.dsh-bloom-starfield')
    window.unmountFixtureSlot('shell.overlay')
    return canvas.width
  }), 0)
})

test('stars are one canvas: no element or compositor animation per star (#158)', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(async () => {
    const f = window.fixture, layer = document.getElementById('dsh-bloom-sparkles')
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    const lit = await f.lit(), before = f.pixels()
    await new Promise(done => setTimeout(done, 200))
    const moves = f.pixels() !== before
    const nodes = [...layer.children].filter(el => !el.matches('b.s-met')).map(el => el.tagName)
    const filters = [...layer.querySelectorAll('b.s-met')].filter(el => getComputedStyle(el).filter !== 'none').length
    const animations = document.getAnimations().length
    document.body.setAttribute('data-bloom-ambience-dark', 'off')
    const off = await f.lit()
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    const back = await f.lit()
    const canvas = document.querySelector('.dsh-bloom-starfield')
    window.unmountFixtureSlot('shell.overlay')
    await new Promise(done => setTimeout(done, 120))
    return { lit, moves, nodes, filters, animations, off, back, released: canvas.width }
  })
  assert.ok(r.lit > 100); assert.ok(r.moves)
  assert.deepEqual(r.nodes, ['CANVAS'])
  assert.equal(r.filters, 0, 'meteor glow must not be a per-frame filter')
  assert.ok(r.animations <= 40, `only the 40 meteors animate: ${r.animations}`)
  assert.equal(r.off, 0); assert.ok(r.back > 100, 'stars return when the preset is shown again')
  assert.equal(r.released, 0, 'the canvas is released after teardown')
})

test('dots drift with a non-zero offset and the layout is seed-stable across remounts', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(() => {
    const star = window.fixture.createStars()[0]
    const start = window.fixture.starFrame(star, -star.driftPhase + star.drift, false)
    const later = window.fixture.starFrame(star, -star.driftPhase + star.drift * 1.5, false)
    const offset = Math.abs(later.dx - start.dx) + Math.abs(later.dy - start.dy)
    const layout = () => window.fixture.buildSparkles(document).innerHTML + JSON.stringify(window.fixture.createStars())
    const a = layout()
    const b = layout()
    window.unmountFixtureSlot('shell.overlay')
    const gone = !document.getElementById('dsh-bloom-sparkles')
    window.remountFixtureSlot('shell.overlay')
    return { offset, same: a === b, gone, one: document.querySelectorAll('#dsh-bloom-sparkles').length === 1 }
  })
  assert.notEqual(r.offset, 0); assert.ok(r.same); assert.ok(r.gone); assert.ok(r.one)
})

test('light presets give distinct themed backdrops; dark keeps its own nebula', async t => {
  const page = await setup(t, false)
  const r = await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.fixture.COMPONENT_CSS
    document.head.append(style)
    document.body.style.setProperty('--bloom-morandi', '146,168,179')
    document.body.style.setProperty('--bloom-accent', '#297cb5')
    const bg = () => getComputedStyle(document.body, '::before').backgroundImage
    const out = { default: bg() }
    for (const p of ['stream', 'wash', 'clear', 'off']) { document.body.setAttribute('data-bloom-ambience-light', p); out[p] = bg() }
    document.body.setAttribute('data-bloom-ambience-light', 'stream')
    document.body.style.setProperty('--bloom-accent', '#b63d73')
    out.pinkStream = bg()
    document.body.setAttribute('data-ds-dark-theme', '')
    out.dark = bg()
    return out
  })
  assert.equal(r.default, r.stream, 'stream is the light default')
  assert.equal(new Set([r.stream, r.wash, r.clear]).size, 3, 'three light presets differ')
  assert.equal(r.off, 'none')
  assert.notEqual(r.stream, r.pinkStream, 'light glass follows the palette')
  assert.notEqual(r.dark, r.stream)
  assert.doesNotMatch(r.dark, /linear-gradient/)
})

test('ambience persists per scheme, rejects foreign presets and survives private mode', async t => {
  const page = await setup(t, false)
  const r = await page.evaluate(() => {
    const f = window.fixture
    const mem = new Map()
    let deny = false
    Object.defineProperty(window, 'localStorage', { configurable: true, get() {
      if (deny) throw new Error('denied')
      return { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) }
    } })
    f.initAmbience()
    const defaults = [document.body.getAttribute('data-bloom-ambience-dark'), document.body.getAttribute('data-bloom-ambience-light')]
    const okDark = f.writeAmbience('dark', 'galaxy')
    const rejected = f.writeAmbience('dark', 'wash')
    f.writeAmbience('light', 'clear')
    const read = [f.readAmbience('dark'), f.readAmbience('light')]
    const glass = document.body.getAttribute('data-bloom-glass')
    deny = true
    const priv = f.readAmbience('dark'); f.writeAmbience('light', 'wash')
    f.clearAmbience()
    return { defaults, okDark, rejected, read, glass, priv, cleared: document.body.hasAttribute('data-bloom-ambience-light') }
  })
  assert.deepEqual(r.defaults, ['galaxy', 'stream'])
  assert.equal(r.okDark, true); assert.equal(r.rejected, false)
  assert.deepEqual(r.read, ['galaxy', 'clear'])
  assert.equal(r.glass, null, 'ambience writes never touch other dimensions')
  assert.equal(r.priv, 'galaxy', 'private mode keeps the just-written choice')
  assert.equal(r.cleared, false)
})

test('extra edge starlight appears only in dark starry sky and covers all four sides', async t => {
  const page = await setup(t, true)
  const result = await page.evaluate(() => {
    const edge = star => star.cluster === 's-galaxy-edge'
    const dots = window.fixture.createStars().filter(edge)
    const sides = [0, 0, 0, 0]
    for (const [i, dot] of dots.entries()) {
      const { x, y } = dot
      if (i % 4 === 0 && y <= 17) sides[0]++
      if (i % 4 === 1 && y >= 83) sides[1]++
      if (i % 4 === 2 && x <= 17) sides[2]++
      if (i % 4 === 3 && x >= 83) sides[3]++
    }
    const visible = () => window.fixture.visibleStars(window.fixture.createStars(), document.body.dataset.bloomAmbienceDark).filter(edge).length
    const modes = {}
    for (const mode of ['corner', 'diagonal', 'galaxy', 'off']) {
      document.body.setAttribute('data-bloom-ambience-dark', mode)
      modes[mode] = visible()
    }
    document.body.removeAttribute('data-ds-dark-theme')
    return {sides, modes, light: getComputedStyle(document.querySelector('#dsh-bloom-sparkles')).display, meteors: document.querySelectorAll('#dsh-bloom-sparkles > b.s-met').length}
  })
  assert.deepEqual(result.sides, [18, 18, 18, 18])
  assert.deepEqual(result.modes, {corner: 0, diagonal: 0, galaxy: 72, off: 0})
  assert.equal(result.light, 'none')
  assert.equal(result.meteors, 60)
})

test('starry-sky fireflies stay visibly present across animation phases', async t => {
  const page = await setup(t, true)
  const samples = await page.evaluate(() => {
    const f = window.fixture
    const stars = f.createStars().filter(star => ['s-galaxy-edge', 's-amb'].includes(star.cluster))
    const counts = [0, .45, .9, 1.35, 1.8].map(time =>
      stars.filter(star => f.starFrame(star, time, true).opacity >= 0.5 && star.size >= 1.5).length)
    return { counts, clearPeaks: stars.filter(star => star.size >= 1.8 && star.peak >= 0.55).length,
      minGlow: Math.min(...stars.map(star => star.glow)),
      dimmest: Math.min(...Array.from({ length: 50 }, (_, i) => f.starFrame(stars[0], i / 10, true).opacity)) }
  })
  assert.ok(samples.clearPeaks >= 45, `too few clearly sized fireflies: ${samples.clearPeaks}`)
  assert.ok(samples.minGlow >= 3, `small fireflies lost their glow: ${samples.minGlow}`)
  assert.ok(samples.counts.every(count => count >= 18), `too few clearly lit fireflies across phases: ${samples.counts}`)
  assert.ok(samples.dimmest > 0, 'fireflies never go fully dark')
})

test('meteor shower shows only in dark galaxy, follows the palette and respects reduced motion', async t => {
  const page = await setup(t, true)
  const shown = () => page.evaluate(() => [...document.querySelectorAll('#dsh-bloom-sparkles > b.s-met')].filter(m => getComputedStyle(m).display !== 'none').length)
  const r = {}
  for (const p of ['corner', 'diagonal', 'galaxy']) { await page.evaluate(p => document.body.setAttribute('data-bloom-ambience-dark', p), p); r[p] = await shown() }
  const colors = await page.evaluate(() => {
    const m = document.querySelector('#dsh-bloom-sparkles > b.s-met')
    document.body.style.setProperty('--bloom-motion-1', '#b63d73'); const pink = getComputedStyle(m).backgroundImage
    document.body.style.setProperty('--bloom-motion-1', '#297cb5'); return { pink, blue: getComputedStyle(m).backgroundImage, anim: getComputedStyle(m).animationName }
  })
  await page.evaluate(() => document.body.removeAttribute('data-ds-dark-theme')); const light = await shown()
  await page.evaluate(() => document.body.setAttribute('data-ds-dark-theme', ''))
  await page.emulateMedia({ reducedMotion: 'reduce' }); const reduced = await shown()
  assert.equal(r.corner, 0); assert.equal(r.diagonal, 0); assert.ok(r.galaxy >= 40)
  assert.notEqual(colors.pink, colors.blue); assert.equal(colors.anim, 'bloom-meteor')
  assert.equal(light, 0); assert.equal(reduced, 0)
})

test('meteors keep the established shape: top-right to bottom-left, 60 streaks, 40 visible by default', async t => {
  const page = await setup(t, true)
  await page.evaluate(() => document.body.setAttribute('data-bloom-ambience-dark', 'galaxy'))
  const r = await page.evaluate(() => {
    const ms = [...document.querySelectorAll('#dsh-bloom-sparkles > b.s-met')]
    const angles = ms.map(m => parseFloat(m.style.getPropertyValue('--rot')))
    const travels = ms.map(m => parseFloat(m.style.getPropertyValue('--travel')))
    const cs = getComputedStyle(ms[0])
    return {
      count: ms.length,
      visible: ms.filter(m => getComputedStyle(m).display !== 'none').length,
      minAngle: Math.min(...angles),
      maxAngle: Math.max(...angles),
      minTravel: Math.min(...travels),
      originX: parseFloat(cs.transformOrigin),
      originY: parseFloat(cs.transformOrigin.split(' ')[1]),
      height: parseFloat(cs.height),
    }
  })
  assert.equal(r.count, 60, 'meteor DOM count supports the dense preset')
  assert.equal(r.visible, 40, 'standard density keeps the original 40 streaks visible')
  // -28deg to -44deg: the streak always falls towards the lower left.
  assert.ok(r.minAngle >= -44.5 && r.maxAngle <= -27.5, `angle range drifted: ${r.minAngle}..${r.maxAngle}`)
  // Long enough to actually reach the bottom-left corner of the screen.
  assert.ok(r.minTravel >= 900, `travel too short to cross the screen: ${r.minTravel}`)
  // The streak rotates around its left-middle point. Percentages resolve to
  // pixels per element, so compare against half of this meteor's own height
  // instead of a literal '50%' string.
  assert.equal(r.originX, 0, 'streak pivots on its left edge')
  assert.ok(Math.abs(r.originY - r.height / 2) < 0.01, `origin ${r.originY} is not the middle of ${r.height}`)
})

test('meteors animate only in flight, then wait out the cycle and fly again (#158)', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(async () => {
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    const seconds = value => parseFloat(value)
    // The layer handles these events after the listeners below, so read the result a frame later.
    const frame = () => new Promise(done => requestAnimationFrame(() => done()))
    const ms = [...document.querySelectorAll('#dsh-bloom-sparkles > b.s-met')].filter(m => getComputedStyle(m).display !== 'none')
    const flying = () => ms.filter(m => m.getAnimations().some(a => a.effect.getComputedTiming().progress !== null)).length
    const share = flying() / ms.length
    const meteor = ms[0], first = getComputedStyle(meteor), before = { name: first.animationName, delay: first.animationDelay, duration: seconds(first.animationDuration), count: first.animationIterationCount }
    const landed = new Promise(done => meteor.addEventListener('animationend', done, { once: true }))
    meteor.getAnimations()[0].finish()
    await landed; await frame()
    const next = getComputedStyle(meteor)
    const after = { name: next.animationName, delay: seconds(next.animationDelay), phase: meteor.getAnimations()[0]?.effect.getComputedTiming().progress }
    // Hiding the sky in flight restores the initial spread.
    const launched = new Promise(done => meteor.addEventListener('animationstart', done, { once: true }))
    meteor.getAnimations()[0].currentTime = after.delay * 1000 + 100
    await launched; await frame()
    const cancelled = new Promise(done => meteor.addEventListener('animationcancel', done, { once: true }))
    document.body.setAttribute('data-bloom-ambience-dark', 'corner')
    await cancelled; await frame()
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    return { share, before, after, restored: getComputedStyle(meteor).animationDelay }
  })
  assert.ok(r.share < .5, `most meteors rest between flights: ${r.share}`)
  assert.equal(r.before.count, '1')
  assert.notEqual(r.after.name, r.before.name, 'a new name restarts the flight')
  assert.equal(r.after.phase, null, 'it waits before flying again')
  assert.ok(Math.abs(r.after.delay / r.before.duration - .76 / .24) < .05, `cycle length changed: ${JSON.stringify(r)}`)
  assert.equal(r.restored, r.before.delay)
})

test('an idle sky wakes the page about 30 times a second, not on every frame (#158)', async t => {
  const page = await setup(t, true)
  const frames = await page.evaluate(async () => {
    const native = window.requestAnimationFrame.bind(window)
    let count = 0
    window.requestAnimationFrame = callback => { count++; return native(callback) }
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    await new Promise(done => setTimeout(done, 300))
    count = 0
    await new Promise(done => setTimeout(done, 1000))
    return count
  })
  assert.ok(frames >= 5 && frames <= 40, `frames requested per second: ${frames}`)
})

test('switching palette re-colours meteors one cycle at a time, not all at once', async t => {
  const page = await setup(t, true)
  await page.evaluate(() => document.body.setAttribute('data-bloom-ambience-dark', 'galaxy'))
  const r = await page.evaluate(async () => {
    const ms = [...document.querySelectorAll('#dsh-bloom-sparkles > b.s-met')]
    // Lock a colour on the first meteor to simulate a streak already in flight.
    ms[0].style.setProperty('--meteor-color', '#ff0000')
    document.body.style.setProperty('--bloom-motion-1', '#00ff00')
    const before = ms[0].style.getPropertyValue('--meteor-color')
    // Fire the animationstart handler the way the browser does.
    ms[0].dispatchEvent(new AnimationEvent('animationstart', { bubbles: true }))
    const after = ms[0].style.getPropertyValue('--meteor-color')
    return { before, after, other: ms[1].style.getPropertyValue('--meteor-color') }
  })
  // The in-flight meteor keeps the old colour until its next cycle starts.
  assert.equal(r.before, '#ff0000')
  // When the cycle restarts it picks up the new palette colour.
  assert.equal(r.after, '#00ff00')
  // Other meteors are untouched: they switch one by one, not all at once.
  assert.notEqual(r.other, '#00ff00')
})

test('starfield pauses frames on window blur and resumes on focus', async t => {
  const page = await setup(t, true)
  const r = await page.evaluate(async () => {
    document.body.setAttribute('data-bloom-ambience-dark', 'galaxy')
    await window.fixture.lit()
    window.dispatchEvent(new Event('blur'))
    await new Promise(done => setTimeout(done, 80))
    const frozen = window.fixture.pixels()
    await new Promise(done => setTimeout(done, 180))
    const stillFrozen = window.fixture.pixels() === frozen
    window.dispatchEvent(new Event('focus'))
    await new Promise(done => setTimeout(done, 200))
    const resumed = window.fixture.pixels() !== frozen
    return { stillFrozen, resumed }
  })
  assert.equal(r.stillFrozen, true)
  assert.equal(r.resumed, true)
})
