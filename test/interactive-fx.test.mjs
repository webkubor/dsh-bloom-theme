import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    contents: `
      import { initTypingGlow, TYPING_SPARKS_ID } from './src/typing.ts';
      import { initAmbientRipple, RIPPLES_ID } from './src/ripple.ts';
      import { initHomeStudio, HOME_STUDIO_ID } from './src/home-studio.ts';
      import { initComposerFrost, resolveShichen, COMPOSER_FROST_ID } from './src/season.ts';
      import { applyMotion, applyFrostEnabled, applyEdgeGlowEnabled, applyTextTone, applyMotionPower, applyUpdateCheckEnabled, readUpdateCheckEnabled } from './src/dom.ts';
      import { buildDetailHTML } from './src/settings.ts';
      import { bindDetailEvents } from './src/detail.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      import { SWITCHER_CSS } from './src/css/switcher.ts';
      import { teardownBloom } from './src/teardown.ts';
      window.fx = {
        initTypingGlow,
        initAmbientRipple,
        initHomeStudio,
        initComposerFrost,
        resolveShichen,
        applyMotion,
        applyFrostEnabled,
        applyEdgeGlowEnabled,
        applyTextTone,
        applyMotionPower,
        applyUpdateCheckEnabled,
        readUpdateCheckEnabled,
        buildDetailHTML,
        bindDetailEvents,
        teardownBloom,
        TYPING_SPARKS_ID,
        RIPPLES_ID,
        HOME_STUDIO_ID,
        COMPOSER_FROST_ID,
        css: BACKGROUND_CSS + '\\n' + COMPONENT_CSS + '\\n' + SWITCHER_CSS,
      };
    `,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
test.after(() => browser.close())

const MOCK_HOME_STATS = {
  ok: true,
  now: Date.now(),
  projects: ['dsh-bloom-theme', 'museav'],
  sessions: [
    {
      at: Date.now() - 3600_000,
      project: 'dsh-bloom-theme',
      blank: false,
      subagent: false,
      turns: 12,
      steps: 44,
      inTok: 12000,
      outTok: 3400,
      cacheRead: 980000,
      cacheWrite: 0,
    },
    {
      at: Date.now() - 86400_000 * 3,
      project: 'museav',
      blank: true,
      subagent: false,
      turns: 0,
      steps: 0,
      inTok: 0,
      outTok: 0,
      cacheRead: 0,
      cacheWrite: 0,
    },
  ],
  modelBuckets: [
    {
      day: new Date().toISOString().slice(0, 10),
      model: 'gemini-4-carbon',
      provider: 'google',
      calls: 9,
      total: 995400,
      inTok: 12000,
      outTok: 3400,
      cacheRead: 980000,
    },
  ],
}

async function setupPage(t, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, ...options })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://bloom.test/**', route => {
    const url = route.request().url()
    if (url.endsWith('/api/bloom/home-stats')) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(MOCK_HOME_STATS) })
    }
    if (url === 'https://bloom.test/') {
      return route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html>
          <html>
            <body data-bloom-variant="mist" data-ds-dark-theme style="margin:0;height:100vh;width:100vw;--bloom-accent:oklch(0.72 0.12 240);--bloom-motion-1:oklch(0.72 0.12 240);--bloom-motion-2:oklch(0.75 0.12 195);--bloom-motion-3:oklch(0.78 0.10 215);">
              <header class="h_header" style="height:40px;"><button id="hdr-btn">Hdr</button></header>
              <aside class="s_sidebarCol" style="position:fixed;left:0;top:40px;width:200px;height:300px;"></aside>
              <main id="bg-area" data-conversation-content data-content-phase="hero" style="margin-left:200px;height:calc(100vh - 40px);position:relative;">
                <div class="m_bubble" style="width:240px;height:48px;margin:20px;"><p id="msg-p">Hello message</p></div>
                <div class="x_composer" style="position:fixed;left:320px;top:240px;width:580px;">
                  <div class="x_card" style="padding:12px;">
                    <textarea id="ta" style="width:540px;height:48px;font-size:14px;padding:8px 12px;"></textarea>
                    <div id="ce" contenteditable="true" style="width:540px;height:28px;font-size:14px;"></div>
                    <button id="send-btn" type="button">Send</button>
                  </div>
                </div>
                <div class="dsh-bloom-switcher" style="position:fixed;right:20px;top:12px;width:40px;height:24px;"></div>
              </main>
            </body>
          </html>`,
      })
    }
    return route.fulfill({ status: 404, body: '' })
  })
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.fx.css
    document.head.appendChild(style)
    window.disposeTyping = window.fx.initTypingGlow()
    window.disposeRipple = window.fx.initAmbientRipple()
    window.disposeHomeStudio = window.fx.initHomeStudio()
    window.disposeComposerFrost = window.fx.initComposerFrost()
  })
  return page
}

test('typing in composer emits sparks above the composer and cleans them up after animation', async t => {
  const page = await setupPage(t)
  await page.locator('#ta').focus()
  await page.keyboard.type('hello world!', { delay: 45 })
  await page.waitForTimeout(80)

  const snapshot = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.TYPING_SPARKS_ID)
    const card = document.querySelector('.x_card')
    const cardRect = card.getBoundingClientRect()
    const horizon = layer?.querySelector('.dsh-bloom-typing-horizon')
    const canvas = layer?.querySelector('canvas.dsh-bloom-typing-canvas')
    const domSparkNodes = layer?.querySelectorAll('i.dsh-bloom-typing-spark').length ?? 0
    return {
      hasCanvas: !!canvas,
      domSparkNodes,
      sparkCount: Number(canvas?.dataset.sparkCount ?? '0'),
      horizonActive: horizon?.dataset.active,
      horizonTop: horizon ? parseFloat(horizon.style.top) : null,
      cardTop: cardRect.top,
    }
  })

  assert.equal(snapshot.hasCanvas, true, 'expected single canvas renderer for typing snow motes')
  assert.equal(snapshot.domSparkNodes, 0, 'expected zero DOM spark nodes')
  assert.ok(snapshot.sparkCount >= 8, `expected high-density sparks, got ${snapshot.sparkCount}`)
  assert.equal(snapshot.horizonActive, 'true')
  assert.ok(Math.abs(snapshot.horizonTop - snapshot.cardTop) <= 2)

  await page.waitForTimeout(2700)
  const after = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.TYPING_SPARKS_ID)
    const canvas = layer?.querySelector('canvas.dsh-bloom-typing-canvas')
    return {
      remainingSparks: Number(canvas?.dataset.sparkCount ?? '0'),
      horizonActive: layer?.querySelector('.dsh-bloom-typing-horizon')?.dataset.active ?? null,
    }
  })
  assert.equal(after.remainingSparks, 0)
  assert.equal(after.horizonActive, null)
})

test('clicking ambient background disturbs 2D glyph wave canvas in matrix mode; foreground and galaxy mode stay inert', async t => {
  const page = await setupPage(t)
  // Default galaxy mode hides the code-matrix ripple layer and ignores background clicks
  await page.mouse.click(960, 180)
  await page.waitForTimeout(80)
  const galaxyState = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.RIPPLES_ID)
    const cv = layer?.querySelector('canvas.dsh-bloom-ripple-canvas')
    return { display: layer ? getComputedStyle(layer).display : null, active: cv?.hasAttribute('data-active') ?? false }
  })
  assert.equal(galaxyState.display, 'none')
  assert.equal(galaxyState.active, false)

  // Switch to dark matrix mode -> code matrix displays and click emits 2D wave
  await page.evaluate(() => { document.body.dataset.bloomAmbienceDark = 'matrix' })
  await page.waitForTimeout(60)
  await page.mouse.click(960, 180)
  await page.waitForTimeout(120)

  const activeInfo = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.RIPPLES_ID)
    const cv = layer?.querySelector('canvas.dsh-bloom-ripple-canvas')
    const ctx = cv?.getContext('2d')
    let nonZero = 0
    if (cv && ctx) {
      const data = ctx.getImageData(Math.max(0, 960 - 40), Math.max(0, 180 - 40), 80, 80).data
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) nonZero++
    }
    return {
      hasCanvas: !!cv,
      display: layer ? getComputedStyle(layer).display : null,
      zIndex: layer ? getComputedStyle(layer).zIndex : null,
      active: cv?.dataset.active,
      nonZero,
    }
  })

  assert.equal(activeInfo.hasCanvas, true)
  assert.equal(activeInfo.display, 'block')
  assert.equal(activeInfo.zIndex, '-1')
  assert.equal(activeInfo.active, 'true')
  assert.ok(activeInfo.nonZero > 0, 'expected painted glyph wave pixels around click')

  // Wait for wave to settle, then verify foreground clicks do not activate wave
  await page.waitForFunction(() => !document.querySelector('canvas.dsh-bloom-ripple-canvas')?.hasAttribute('data-active'), { timeout: 6000 })

  for (const sel of ['#ta', '#send-btn', '#msg-p', '.m_bubble', '.s_sidebarCol', '#hdr-btn', '.dsh-bloom-switcher']) {
    await page.locator(sel).click({ force: true })
  }
  await page.waitForTimeout(60)
  const fgActive = await page.evaluate(() => document.querySelector('canvas.dsh-bloom-ripple-canvas')?.hasAttribute('data-active'))
  assert.equal(fgActive, false)
})

test('matrix accepts empty space beside prose without firing on text or controls', async t => {
  const page = await setupPage(t, { deviceScaleFactor: 1.5 })
  await page.evaluate(() => {
    document.body.dataset.bloomAmbienceDark = 'matrix'
    document.body.insertAdjacentHTML('beforeend', `<section id="prose" style="position:fixed;left:250px;top:400px;width:650px;z-index:10;font:18px/1.5 sans-serif">
      <p>普通段落</p><h3><strong>Title</strong></h3><ul><li>列表内容</li></ul>
      <blockquote><p>这一行的文字比下一行要长很多，不能按整个段落判断<br>短行</p></blockquote>
      <p id="wrapped" style="width:24ch;font:18px/1.5 monospace;word-break:break-all">abcdefghijklmnopqrstuvwxyz123</p>
      <button style="width:500px">Button</button>
    </section>`)
  })
  const canvas = page.locator('canvas.dsh-bloom-ripple-canvas')
  const click = async (x, y, expected, label) => {
    await page.waitForTimeout(80) // let the 60 ms ripple throttle expire
    await canvas.evaluate(el => { delete el.dataset.lastX; delete el.dataset.lastY })
    await page.mouse.click(x, y)
    const origin = await canvas.evaluate(el => [el.dataset.lastX, el.dataset.lastY])
    assert.deepEqual(origin, expected ? [String(x), String(y)] : [undefined, undefined], label)
  }
  for (const sel of ['#prose > p:first-child', '#prose strong', '#prose li', '#prose blockquote p', '#wrapped']) {
    const [x, y, end] = await page.locator(sel).evaluate(el => {
      const range = document.createRange()
      range.selectNodeContents(el.lastChild)
      const rects = range.getClientRects()
      const rect = rects[rects.length - 1]
      return [Math.round(rect.left + 5), Math.round(rect.top + rect.height / 2), Math.ceil(rect.right)]
    })
    await click(x, y, false, `${sel} text`)
    await click(end + 12, y, true, `${sel} trailing blank`)
  }
  const button = await page.locator('#prose button').boundingBox()
  await click(Math.round(button.x + 16), Math.round(button.y + button.height / 2), false, 'button padding')
  const bubble = await page.locator('.m_bubble').boundingBox()
  await click(Math.round(bubble.x + bubble.width - 10), Math.round(bubble.y + 10), false, 'bubble padding')
})

test('matrix changes only dirty cells, restores idle pixels and releases the canvas when disabled', async t => {
  const page = await setupPage(t, { deviceScaleFactor: 1.5 })
  const result = await page.evaluate(async () => {
    const cv = document.querySelector('canvas.dsh-bloom-ripple-canvas')
    const ctx = cv.getContext('2d')
    const preset = async value => {
      document.body.dataset.bloomAmbienceDark = value
      await Promise.resolve() // let the fixture's MutationObserver run
    }
    // Compare RGBA before canvas premultiplication. GPU and CPU readback can round
    // low-alpha RGB differently when repeated getImageData switches backends.
    let partial = false, image
    const submit = ctx.putImageData.bind(ctx)
    ctx.putImageData = (...args) => {
      image = args[0]
      if (args.length === 7 && args[5] * args[6] < cv.width * cv.height) partial = true
      submit(...args)
    }
    await preset('matrix')
    const idle = image.data.slice()
    const readAlpha = () => ctx.getImageData(0, 0, cv.width, cv.height).data
    const idleCanvas = readAlpha()
    const same = () => {
      const frame = image.data
      if (frame.length !== idle.length || !frame.every((v, i) => v === idle[i])) return false
      const canvas = readAlpha()
      for (let i = 3; i < canvas.length; i += 4) if (canvas[i] !== idleCanvas[i]) return false
      return true
    }
    // Drive the real canvas deterministically, without waiting for a six-second animation.
    const original = window.requestAnimationFrame
    const queue = []
    window.requestAnimationFrame = cb => queue.push(cb)
    let changed = false, frames = 0
    try {
      const start = performance.now()
      document.getElementById('bg-area').dispatchEvent(new PointerEvent('pointerdown', {
        button: 0, bubbles: true, clientX: 960, clientY: 180,
      }))
      while (queue.length && frames < 600) {
        queue.shift()(start + ++frames * 1000 / 60)
        if (frames === 10) changed = !same()
      }
    } finally { window.requestAnimationFrame = original }
    const restored = same() && !cv.hasAttribute('data-active') && !queue.length
    await preset('off')
    const released = cv.width === 0 && cv.height === 0
    await preset('matrix')
    return { partial, changed, restored, released, rebuilt: same() }
  })
  assert.deepEqual(result, { partial: true, changed: true, restored: true, released: true, rebuilt: true })
})

test('Home Studio panel renders real stats in hero phase and hides when phase turns active', async t => {
  const page = await setupPage(t)
  await page.waitForSelector(`#${MOCK_HOME_STATS ? 'dsh-bloom-home-studio' : 'x'}:not([hidden])`, { timeout: 5000 })

  const hs = await page.evaluate(() => {
    const root = document.getElementById(window.fx.HOME_STUDIO_ID)
    const cards = root.querySelectorAll('.dsh-bloom-hs-card')
    const cells = root.querySelectorAll('.dsh-bloom-hs-cell')
    const litCells = root.querySelectorAll('.dsh-bloom-hs-cell:not([data-lv="0"])')
    return {
      hidden: root.hidden,
      cardCount: cards.length,
      cellCount: cells.length,
      litCount: litCells.length,
      text: root.textContent,
    }
  })

  assert.equal(hs.hidden, false)
  assert.equal(hs.cardCount, 6)
  assert.equal(hs.cellCount, 140)
  assert.ok(hs.litCount >= 1)
  assert.match(hs.text, /gemini-4-carbon/)

  await page.locator('#dsh-bloom-home-studio .dsh-bloom-hs-cell:not([data-lv="0"])').first().hover()
  const hoverState = await page.evaluate(() => {
    const hover = document.querySelectorAll('#dsh-bloom-home-studio .dsh-bloom-hs-cell.is-hover').length
    const neighbor = document.querySelectorAll('#dsh-bloom-home-studio .dsh-bloom-hs-cell.is-neighbor').length
    const tip = document.querySelector('#dsh-bloom-home-studio .dsh-bloom-hs-tip')
    return { hover, neighbor, tipVisible: tip?.dataset.visible }
  })
  assert.equal(hoverState.hover, 1)
  assert.ok(hoverState.neighbor >= 2)
  assert.equal(hoverState.tipVisible, 'true')

  await page.locator('[data-hs-tab="models"]').click()
  assert.match(await page.locator(`#${'dsh-bloom-home-studio'}`).innerText(), /9 次/)

  await page.locator('[data-hs-tab="quota"]').click()
  assert.equal(await page.locator('[data-hs-tab="quota"]').getAttribute('aria-selected'), 'true')

  // Reproduce React overlay mounting AFTER initHomeStudio(): stray body copy must be removed and tabs must still click
  await page.evaluate(() => {
    const stray = document.getElementById(window.fx.HOME_STUDIO_ID)
    stray?.remove()
    const overlay = document.createElement('div')
    overlay.className = 'dsh-bloom-overlay'
    const late = document.createElement('section')
    late.id = window.fx.HOME_STUDIO_ID
    late.className = window.fx.HOME_STUDIO_ID
    late.hidden = true
    overlay.appendChild(late)
    document.body.appendChild(overlay)
  })
  await page.waitForSelector('#dsh-bloom-home-studio:not([hidden]) [data-hs-tab="overview"]', { timeout: 5000 })
  assert.equal(await page.locator('#dsh-bloom-home-studio').count(), 1)
  await page.locator('#dsh-bloom-home-studio [data-hs-tab="overview"]').click()
  assert.equal(await page.locator('#dsh-bloom-home-studio [data-hs-tab="overview"]').getAttribute('aria-selected'), 'true')

  await page.evaluate(() => {
    document.querySelector('[data-conversation-content]').setAttribute('data-content-phase', 'active')
  })
  await page.waitForFunction(() => document.getElementById(window.fx.HOME_STUDIO_ID)?.hidden === true)
})

test('motion off and reduced motion suppress sparks and active ripples; idle runs zero rAF', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => { document.body.dataset.bloomAmbienceDark = 'matrix' })
  await page.waitForTimeout(150)
  const idleRafs = await page.evaluate(async () => {
    let calls = 0
    const orig = window.requestAnimationFrame
    window.requestAnimationFrame = (cb) => { calls++; return orig(cb) }
    await new Promise(r => setTimeout(r, 300))
    window.requestAnimationFrame = orig
    return calls
  })
  assert.equal(idleRafs, 0, 'no permanent rAF loop while idle')

  await page.evaluate(() => window.fx.applyMotion(false))
  await page.locator('#ta').focus()
  await page.keyboard.type('quiet')
  await page.mouse.click(960, 180)
  await page.waitForTimeout(80)
  assert.equal(await page.evaluate(() => Number(document.querySelector('canvas.dsh-bloom-typing-canvas')?.dataset.sparkCount ?? '0')), 0)
  assert.equal(await page.evaluate(() => document.querySelector('canvas.dsh-bloom-ripple-canvas')?.hasAttribute('data-active')), false)

  await page.evaluate(() => {
    window.disposeTyping()
    window.disposeRipple()
    window.disposeHomeStudio()
    window.disposeComposerFrost()
    window.fx.teardownBloom()
  })
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.TYPING_SPARKS_ID)), null)
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.RIPPLES_ID)), null)
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.HOME_STUDIO_ID)), null)
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.COMPOSER_FROST_ID)), null)
})

test('Home Studio stays below the composer on short screens', async t => {
  const page = await setupPage(t, { viewport: { width: 1280, height: 620 } })
  await page.waitForSelector('#dsh-bloom-home-studio:not([hidden])', { timeout: 5000 })
  const panel = await page.locator('#dsh-bloom-home-studio').boundingBox()
  const card = await page.locator('.x_card').boundingBox()
  assert.ok(panel.y >= card.y + card.height)
  await page.locator('#send-btn').click({ trial: true, timeout: 2000 })
})

test('frost turned on after starting off appears on the composer at once', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => { window.fx.applyFrostEnabled(false); window.fx.initComposerFrost() })
  const shown = () => page.evaluate(() => { const el = document.getElementById(window.fx.COMPOSER_FROST_ID); return !!el && getComputedStyle(el).display !== 'none' })
  await page.waitForTimeout(100)
  assert.equal(await shown(), false)
  await page.evaluate(() => window.fx.applyFrostEnabled(true))
  await page.waitForFunction(() => getComputedStyle(document.getElementById(window.fx.COMPOSER_FROST_ID)).display !== 'none', null, { timeout: 2000 })
  await page.evaluate(() => window.fx.applyFrostEnabled(false))
  assert.equal(await shown(), false)
})

test('every clock hour maps to its traditional double-hour', async t => {
  const page = await setupPage(t)
  const hours = await page.evaluate(() => Array.from({ length: 24 }, (_, h) => window.fx.resolveShichen(new Date(2026, 11, 26, h, 59))))
  assert.equal(hours.map(h => h.name.split(' ')[0]).join(' '), 'Zi Chou Chou Yin Yin Mao Mao Chen Chen Si Si Wu Wu Wei Wei Shen Shen You You Xu Xu Hai Hai Zi')
  assert.equal(hours[22].title, 'Hai hour · people at rest 21:00–23:00')
  assert.equal(hours[0].title, 'Zi hour · midnight 23:00–01:00')
  assert.equal(hours[23].title, 'Zi hour · midnight 23:00–01:00')
})

test('granular switches control frost, edge glow, text tone, power saving, and update check', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => {
    const panel = document.createElement('div')
    panel.id = 'test-settings'
    panel.innerHTML = window.fx.buildDetailHTML()
    document.body.appendChild(panel)
    window.fx.bindDetailEvents(panel)
  })
  await page.locator('#test-settings [data-frost="off"]').click()
  await page.locator('#test-settings [data-edge-glow="off"]').click()
  await page.locator('#test-settings [data-text-tone="soft"]').click()
  await page.locator('#test-settings [data-font-scale="large"]').click()
  await page.locator('#test-settings [data-line-height="relaxed"]').click()
  await page.locator('#test-settings [data-blur-range]').fill('30')
  await page.locator('#test-settings [data-blur-range]').dispatchEvent('input')
  await page.locator('#test-settings [data-motion-power="plugged"]').click()
  await page.locator('#test-settings [data-update-check="off"]').click()

  await page.locator('#ta').focus()
  await page.keyboard.type('suppressed')
  await page.waitForTimeout(80)

  const state = await page.evaluate(() => ({
    frost: document.body.getAttribute('data-bloom-frost'),
    edgeGlow: document.body.getAttribute('data-bloom-edge-glow'),
    typing: document.body.getAttribute('data-bloom-typing'),
    textTone: document.body.getAttribute('data-bloom-text-tone'),
    fontScale: document.body.getAttribute('data-bloom-font-scale'),
    lineHeight: document.body.getAttribute('data-bloom-line-height'),
    blurVar: document.body.style.getPropertyValue('--bloom-glass-blur'),
    power: localStorage.getItem('dsh-bloom-motion-power'),
    updEnabled: window.fx.readUpdateCheckEnabled(),
    frostDisplay: getComputedStyle(document.getElementById(window.fx.COMPOSER_FROST_ID)).display,
  }))
  assert.equal(state.frost, 'off')
  assert.equal(state.edgeGlow, 'off')
  assert.equal(state.typing, null)
  assert.equal(state.textTone, 'soft')
  assert.equal(state.fontScale, 'large')
  assert.equal(state.lineHeight, 'relaxed')
  assert.equal(state.blurVar, '30px')
  assert.equal(state.power, 'plugged')
  assert.equal(state.updEnabled, false)
  assert.equal(state.frostDisplay, 'none')
})

test('typing sparks follow active season, filter IME composing, keep delete light, burst on real send, and pause on window blur', async t => {
  const page = await setupPage(t)

  // IME composing events must not emit sparks, while compositionend commits do.
  const ime = await page.evaluate(async () => {
    const ta = document.getElementById('ta')
    ta.focus()
    ta.value = 'ni'
    ta.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'ni', inputType: 'insertCompositionText', isComposing: true }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const duringCompose = Number(document.querySelector('canvas.dsh-bloom-typing-canvas')?.dataset.sparkCount ?? '0')

    document.body.dataset.bloomSeasonOverride = 'spring'
    ta.value = '你好'
    ta.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '你好' }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const cv = document.querySelector('canvas.dsh-bloom-typing-canvas')
    const afterCommit = Number(cv?.dataset.sparkCount ?? '0')
    const springTag = cv?.dataset.season ?? null

    // Window blur immediately halts sparks and clears typing state.
    window.dispatchEvent(new Event('blur'))
    const afterBlur = Number(cv?.dataset.sparkCount ?? '0')
    const typingOnBlur = document.body.getAttribute('data-bloom-typing')

    // Refocus and delete to empty -> keeps normal delete sparks (4), does NOT trigger send burst.
    window.dispatchEvent(new Event('focus'))
    document.body.dataset.bloomSeasonOverride = 'winter'
    ta.value = ''
    ta.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteContentBackward' }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const deleteCount = Number(cv?.dataset.sparkCount ?? '0')
    const winterTag = cv?.dataset.season ?? null

    // Real send signal (data-phase -> sending) triggers wide send burst (>= 14).
    window.dispatchEvent(new Event('blur'))
    window.dispatchEvent(new Event('focus'))
    const ce = document.getElementById('ce')
    ce.setAttribute('data-composer-input', 'true')
    ce.setAttribute('data-phase', 'plain')
    await new Promise(r => requestAnimationFrame(r))
    ce.setAttribute('contenteditable', 'false')
    ce.setAttribute('data-phase', 'sending')
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const sendBurstCount = Number(cv?.dataset.sparkCount ?? '0')
    ce.setAttribute('data-phase', 'plain')
    ce.setAttribute('contenteditable', 'true')

    // Disabling frost drops seasonal spark tagging back to palette mode at once.
    window.fx.applyFrostEnabled(false)
    await new Promise(r => setTimeout(r, 45))
    ta.value = 'hi'
    ta.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'hi', inputType: 'insertText' }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const offTag = cv?.dataset.season ?? null

    return { duringCompose, afterCommit, springTag, afterBlur, typingOnBlur, deleteCount, winterTag, sendBurstCount, offTag }
  })

  assert.equal(ime.duringCompose, 0)
  assert.ok(ime.afterCommit >= 7, `expected sparks on compositionend, got ${ime.afterCommit}`)
  assert.equal(ime.springTag, 'spring')
  assert.equal(ime.afterBlur, 0)
  assert.equal(ime.typingOnBlur, null)
  assert.equal(ime.deleteCount, 4, `expected delete to empty to emit 4 sparks, got ${ime.deleteCount}`)
  assert.equal(ime.winterTag, 'winter')
  assert.ok(ime.sendBurstCount >= 14, `expected real send burst >= 14, got ${ime.sendBurstCount}`)
  assert.equal(ime.offTag, null)
})

test('composer frost refreshes daypart on window focus', async t => {
  const page = await setupPage(t)
  const daypart = await page.evaluate(async () => {
    document.body.dataset.bloomDaypartOverride = 'dawn'
    window.dispatchEvent(new Event('focus'))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const first = document.getElementById(window.fx.COMPOSER_FROST_ID)?.dataset.bloomDaypart
    document.body.dataset.bloomDaypartOverride = 'night'
    window.dispatchEvent(new Event('focus'))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const second = document.getElementById(window.fx.COMPOSER_FROST_ID)?.dataset.bloomDaypart
    return { first, second }
  })
  assert.deepEqual(daypart, { first: 'dawn', second: 'night' })
})
