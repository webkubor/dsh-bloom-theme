import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    contents: `import './test/slot-fixture.mjs'; import './src/client.ts';
      import { buildDetailEl, createBloomSettings } from './src/settings.ts';
      import { applyVariant } from './src/switcher.ts';
      import * as React from 'react';
      import { createRoot } from 'react-dom/client';
      import { flushSync } from 'react-dom';
      window.fixture = { buildDetailEl, applyVariant, mountSettings() {
        const host = document.createElement('div');
        document.body.append(host);
        const root = createRoot(host);
        flushSync(() => root.render(React.createElement(createBloomSettings(React))));
        window.unmountSettings = () => { flushSync(() => root.unmount()); host.remove(); };
      } };
      const services = { slots: window.fixtureSlots };
      const pending = [];
      window.__events = window.__events ?? {};
      const strictCtx = (declared = []) => new Proxy({}, {
        get(_, key) {
          if (key === 'effect') return (fn) => {
            const dispose = fn();
            if (typeof dispose === 'function') window.__disposers.push(dispose);
            return dispose;
          };
          // cordis 核心事件 API（on/off/emit）**不是** inject 出来的服务：
          // 宿主自己的 dsh-client-ui-theme 就是 ctx.on('theme/change', sync)
          // 而它的 exports.inject 里没有 'theme'。替身不给这三个 = 比宿主还严，
          // 测的是一个真实宿主里不存在的问题（2026-11-21 踩过）。
          if (key === 'on') return (event, listener) => {
            const bucket = window.__events?.[event] ?? (window.__events[event] = new Set());
            bucket.add(listener);
            return () => bucket.delete(listener);
          };
          if (key === 'off') return (event, listener) => { window.__events?.[event]?.delete(listener); return () => {} };
          if (key === 'emit') return (event, payload) => {
            for (const listener of window.__events?.[event] ?? []) listener(payload);
          };
          if (key === 'inject') return (names, cb) => {
            const run = () => cb(strictCtx([...declared, ...names]));
            if (names.every(n => services[n] !== undefined)) run();
            else pending.push({ names, run });
          };
          if (typeof key === 'symbol' || key === 'then') return undefined;
          if (!declared.includes(key)) throw new Error('cannot get property "' + String(key) + '" without inject');
          return services[key];
        }
      });
      window.applyModule = (localeService, themeService) => {
        window.__disposers = [];
        if (localeService) services.locale = localeService;
        if (themeService) {
          services.theme = themeService;
          services['theme'] = themeService;
        }
        for (let i = pending.length - 1; i >= 0; i--) {
          if (pending[i].names.every(n => services[n] !== undefined)) {
            pending.splice(i, 1)[0].run();
          }
        }
        const mod = window.__ModuleLoader__._module;
        mod.apply(strictCtx(mod.inject ?? []));
      };
      window.disposeAll = () => {
        window.disposeFixtureSlots();
        while (window.__disposers.length) {
          const d = window.__disposers.pop();
          try { d(); } catch (e) { console.error('disposer err', e); }
        }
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

async function setupPage(t) {
  const context = await browser.newContext({ locale: 'zh-CN' })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('**/*', (route) => {
    const url = route.request().url()
    if (url === 'https://bloom.test/') {
      return route.fulfill({
        contentType: 'text/html',
        // Clipped host header: overflow hidden + contain:paint + its own low stacking context, with the
        // transcript stacked above it. A popup that stays inside the header is cut off / covered here.
        body: `<html><body style="margin:0">
<div id="scroller" style="height:100vh;overflow:auto">
<header style="position:relative;z-index:1;height:44px;overflow:hidden;contain:paint;display:flex;justify-content:center;align-items:center;margin-top:120px">
<div data-fixture-header style="display:flex"></div><div class="_headerUtilities"></div></header>
<main id="transcript" style="position:relative;z-index:5;height:2000px;background:rgb(250,250,250)">
<div data-turn-process><span class="_label">深度求索中，用时 1分30秒</span></div></main>
</div></body></html>`,
      })
    }
    return route.fulfill({ status: 404, body: '' })
  })
  await page.goto('https://bloom.test/')
  await page.evaluate(() => {
    const dicts = {}
    const listeners = new Set()
    window.mockLocale = {
      active: 'zh',
      register(ns, dict) { dicts[ns] = dict; return () => delete dicts[ns] },
      bind(ns) { return (key) => dicts[ns]?.[this.active]?.[key] ?? key },
      subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    }
    window.mockTheme = {
      preference: 'dark',
      getTheme: () => ({ preference: 'dark', active: { colorScheme: 'dark' } }),
      setTheme: (val) => {},
    }
  })
  await page.addScriptTag({ content: outputFiles[0].text })
  return page
}

test('loading script alone does not mount styles or switcher before apply', async (t) => {
  const page = await setupPage(t)
  const stylesCount = await page.evaluate(() => document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length)
  const switcherCount = await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length)
  assert.equal(stylesCount, 0, 'no styles injected at top level')
  assert.equal(switcherCount, 0, 'no switcher injected at top level')
})

test('apply mounts DOM elements and styles, teardown cleanly removes them all', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))

  const appliedStyles = await page.evaluate(() => document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length)
  const appliedSwitcher = await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length)
  const appliedBodyVariant = await page.evaluate(() => document.body.dataset.bloomVariant)
  assert.equal(appliedStyles, 5, 'all 5 css styles injected')
  assert.equal(appliedSwitcher, 1, 'switcher mounted')
  assert.ok(appliedBodyVariant, 'body has bloom variant')

  // Now dispose all effect disposers
  await page.evaluate(() => window.disposeAll())

  const postStyles = await page.evaluate(() => document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length)
  const postSwitcher = await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length)
  const postBodyVariant = await page.evaluate(() => document.body.dataset.bloomVariant)
  const postSparkles = await page.evaluate(() => document.getElementById('dsh-bloom-sparkles'))

  assert.equal(postStyles, 0, 'styles removed on teardown')
  assert.equal(postSwitcher, 0, 'switcher removed on teardown')
  assert.equal(postBodyVariant, undefined, 'body variant attribute removed')
  assert.equal(postSparkles, null, 'sparkles removed on teardown')
})

test('Bloom settings are styled before the conversation header mounts', async (t) => {
  const page = await setupPage(t)
  const result = await page.evaluate(() => {
    const register = window.fixtureSlots.register.bind(window.fixtureSlots)
    window.fixtureSlots.register = (options, component) => register(
      options, options.name === 'conversation.session.header.utilities' ? () => null : component,
    )
    window.applyModule(window.mockLocale, window.mockTheme)
    const detail = window.fixture.buildDetailEl()
    document.body.append(detail)
    const row = detail.querySelector('.dsh-bloom-row')
    const icon = row.querySelector('svg')
    return { switcher: !!document.querySelector('.dsh-bloom-switcher'), rowLayout: getComputedStyle(row).display, iconWidth: icon.getBoundingClientRect().width }
  })
  assert.equal(result.switcher, false)
  assert.equal(result.rowLayout, 'flex')
  assert.ok(result.iconWidth > 0 && result.iconWidth <= 24, `unexpected settings icon width: ${result.iconWidth}`)
})

test('settings can change every palette without a conversation header and follow later palette changes', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => {
    const register = window.fixtureSlots.register.bind(window.fixtureSlots)
    window.fixtureSlots.register = (options, component) => register(
      options, options.name === 'conversation.session.header.utilities' ? () => null : component,
    )
    window.applyModule(window.mockLocale, window.mockTheme)
    window.fixture.mountSettings()
  })
  assert.equal(await page.locator('.dsh-bloom-trigger').count(), 0, 'host blank page has no utilities anchor')
  const group = page.getByRole('radiogroup', { name: '配色', exact: true })
  assert.equal(await group.count(), 1, 'settings provide an independently reachable palette control')
  const swatches = group.locator('.dsh-bloom-swatch[data-variant]')
  const variants = await swatches.evaluateAll(nodes => nodes.map(node => node.dataset.variant))
  assert.equal(variants.length, 15)
  for (const variant of variants) {
    await group.locator(`.dsh-bloom-swatch[data-variant="${variant}"]`).click()
    await page.waitForFunction(value => document.body.dataset.bloomVariant === value, variant)
  }
  await page.evaluate(() => window.fixture.applyVariant('aurora'))
  await page.waitForFunction(() => document.querySelector('.dsh-bloom-swatch[data-variant="aurora"]')?.dataset.active === 'true')
  await page.evaluate(() => {
    window.mockLocale.active = 'en'
    window.dispatchEvent(new Event('dsh-bloom-lang-change'))
  })
  assert.equal(
    await page.getByRole('radiogroup', { name: 'Palette', exact: true }).locator('.dsh-bloom-swatch[data-active="true"]').getAttribute('data-variant'),
    'aurora',
    'language rebuild keeps the selected palette',
  )
  await page.evaluate(() => window.unmountSettings())
})

test('switcher and decorations render only through declared React Slots and survive remount', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  const regs = await page.evaluate(() => window.slotRegistrations.map(r => r.name).sort())
  assert.deepEqual(regs, ['conversation.session.header.utilities', 'settings.section', 'settings.section.icon', 'shell.overlay'])
  assert.deepEqual(await page.evaluate(() => window.slotViolations), [], 'registrations follow the official { name, id, order } shape')
  // Ownership: the header Slot holds only Bloom's empty anchor; the whole widget lives in Bloom's overlay container.
  assert.equal(await page.evaluate(() =>
    document.querySelector('[data-fixture-slot="conversation.session.header.utilities"] [data-bloom-slot="switcher"]')?.children.length), 0, 'anchor stays empty')
  assert.equal(await page.evaluate(() =>
    document.querySelectorAll('[data-fixture-slot="shell.overlay"] [data-bloom-slot="decorations"] > .dsh-bloom-switcher').length), 1, 'widget mounted in own overlay container')
  assert.equal(await page.evaluate(() => document.querySelectorAll('header .dsh-bloom-switcher').length), 0, 'no widget inside the host header')
  assert.equal(await page.evaluate(() =>
    !!document.querySelector('[data-fixture-slot="shell.overlay"] #dsh-bloom-sparkles')), true)
  assert.equal(await page.evaluate(() => document.querySelector('._headerUtilities').children.length), 0, 'host header untouched')

  await page.evaluate(() => window.unmountFixtureSlot('conversation.session.header.utilities'))
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 0, 'React unmount removes switcher')
  await page.evaluate(() => window.remountFixtureSlot('conversation.session.header.utilities'))
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 1, 'remount yields exactly one')

  await page.click('.dsh-bloom-trigger')
  assert.equal(await page.locator('.dsh-bloom-menu').evaluate(el => el.hidden), false, 'remounted switcher is interactive')
  // 2026-12-05：色块回到纯色（owner 实看「像豆一样，很丑」后去掉圆印与汉字）。
  // 这里查色板本身：非零尺寸 + 真的涂了该配色的颜色（不是 transparent / none）。
  const swatches = await page.evaluate(() => [...document.querySelectorAll('.dsh-bloom-option__swatch')].map(p => {
    const r = p.getBoundingClientRect(); return { w: r.width, h: r.height, fill: getComputedStyle(p).backgroundColor }
  }))
  assert.ok(swatches.length > 0, 'swatch grid rendered after remount')
  assert.ok(swatches.every(p => p.w > 0 && p.h > 0), 'every swatch has a real box after remount')
  assert.ok(swatches.every(p => p.fill && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(p.fill)), 'every swatch paints its palette colour after remount')
  const labels = await page.evaluate(() => [...document.querySelectorAll('.dsh-bloom-option')].map(o => o.getAttribute('aria-label') ?? ''))
  assert.ok(labels.every(l => l.includes('·')), 'every swatch still names its variant and poem for screen readers')
  await page.mouse.click(5, 700)
  assert.equal(await page.locator('.dsh-bloom-menu').evaluate(el => el.hidden), true, 'single outside-click listener still works')
  await page.evaluate(() => window.disposeAll())
  assert.equal(await page.evaluate(() => document.querySelectorAll('[data-fixture-slot]').length), 0, 'slot hosts disposed')
})

// Geometry helpers: Bloom's anchor vs its trigger, and what is actually hit at a point.
const anchorAndTrigger = page => page.evaluate(async () => {
  // The trigger plays a 0.2s bloom-fade-down entrance (transform). Measure the settled box, then let
  // ResizeObserver deliver (it runs between layout and paint).
  // A restarted animation rejects its old .finished with AbortError; re-read until none are pending.
  for (let i = 0; i < 10; i++) {
    const pending = document.querySelector('.dsh-bloom-trigger').getAnimations()
      .filter(a => a.playState !== 'finished' && Number.isFinite(a.effect?.getComputedTiming().endTime))
    if (!pending.length) break
    await Promise.all(pending.map(a => a.finished.catch(() => {})))
  }
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  const r = el => { const b = el.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height } }
  return { anchor: r(document.querySelector('[data-bloom-slot="switcher"]')), trigger: r(document.querySelector('.dsh-bloom-trigger')) }
})
const assertTriggerOnAnchor = (g, at) => {
  for (const k of ['x', 'y', 'w', 'h']) assert.ok(Math.abs(g.anchor[k] - g.trigger[k]) <= 1, `${at}: trigger ${k}=${g.trigger[k]} vs anchor ${g.anchor[k]} (${JSON.stringify(g)})`)
  assert.ok(g.trigger.w > 0 && g.trigger.h > 0, `${at}: trigger has a size`)
}

test('menu escapes a clipped, lower-stacked host header and tracks Bloom\'s own anchor', async (t) => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1000, height: 700 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  assertTriggerOnAnchor(await anchorAndTrigger(page), 'initial')

  // Trigger itself is clickable at its centre (the overlay layer passes pointer events through elsewhere).
  const hitTrigger = await page.evaluate(() => {
    const b = document.querySelector('.dsh-bloom-trigger').getBoundingClientRect()
    return !!document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest('.dsh-bloom-trigger')
  })
  assert.ok(hitTrigger, 'trigger is the topmost element at its own centre')
  await page.click('.dsh-bloom-trigger')
  const menu = await page.evaluate(() => {
    const m = document.querySelector('.dsh-bloom-menu'), b = m.getBoundingClientRect()
    const header = document.querySelector('header').getBoundingClientRect()
    // Hit-test the part of the menu inside the viewport, including just below the header's clip edge.
    const visibleBottom = Math.min(b.bottom, innerHeight) - 4
    const probes = [[0.5, 0.5], [0.5, 0.95], [0.2, 0.75], [0.8, 0.75], [0.5, 0.02]].map(([fx, fy]) => {
      const el = document.elementFromPoint(b.left + b.width * fx, b.top + (visibleBottom - b.top) * fy)
      return { fx, fy, inMenu: !!el?.closest('.dsh-bloom-menu'), hit: el ? `${el.tagName}#${el.id}.${el.className}` : null }
    })
    const cs = getComputedStyle(m)
    return { hidden: m.hidden, top: b.top, h: b.height, bottom: b.bottom, vh: innerHeight, headerBottom: header.bottom, maxH: cs.maxHeight, overflowY: cs.overflowY, probes }
  })
  assert.equal(menu.hidden, false)
  assert.ok(menu.bottom > menu.headerBottom + 100, `menu extends well past the clipped header (${menu.bottom} vs ${menu.headerBottom})`)
  for (const p of menu.probes) assert.ok(p.inMenu, `menu point ${p.fx},${p.fy} hits ${p.hit} instead of the menu (${JSON.stringify({ ...menu, probes: undefined })})`)
  // Real interaction through the overlay, below the header's clip edge. Let the staggered option
  // entrance finish first so the click lands on a settled row.
  await page.evaluate(async () => {
    const m = document.querySelector('.dsh-bloom-menu')
    await Promise.all(m.getAnimations({ subtree: true })
      .filter(a => Number.isFinite(a.effect?.getComputedTiming().endTime)).map(a => a.finished.catch(() => {})))
  })
  const before = await page.evaluate(() => document.body.dataset.bloomVariant)
  const target = await page.evaluate(cur => [...document.querySelectorAll('.dsh-bloom-option')].map(o => o.dataset.variant).find(v => v !== cur), before)
  await page.click(`.dsh-bloom-option[data-variant="${target}"]`)
  // ViewTransition applies the palette asynchronously after capturing the old frame.
  await page.waitForFunction(expected => document.body.dataset.bloomVariant === expected, target)
  assert.equal(await page.evaluate(() => document.body.dataset.bloomVariant), target, `option below the header edge is clickable (before ${before}, target ${target})`)

  // Inner scroll container moves the header: capture-phase scroll listener re-anchors.
  await page.evaluate(() => { document.getElementById('scroller').scrollTop = 80 })
  await page.waitForFunction(() => Math.abs(document.querySelector('.dsh-bloom-trigger').getBoundingClientRect().top - document.querySelector('[data-bloom-slot="switcher"]').getBoundingClientRect().top) <= 1)
  const scrolled = await anchorAndTrigger(page)
  assertTriggerOnAnchor(scrolled, 'after scroll')
  assert.ok(Math.abs(scrolled.anchor.y - 40) <= 12, `anchor actually moved up with the scroll (y=${scrolled.anchor.y})`)

  // Viewport resize re-centres the header content: the widget follows.
  const xBefore = scrolled.anchor.x
  await page.setViewportSize({ width: 700, height: 700 })
  await page.waitForFunction(() => Math.abs(document.querySelector('.dsh-bloom-trigger').getBoundingClientRect().left - document.querySelector('[data-bloom-slot="switcher"]').getBoundingClientRect().left) <= 1)
  const resized = await anchorAndTrigger(page)
  assertTriggerOnAnchor(resized, 'after resize')
  assert.ok(resized.anchor.x < xBefore - 100, `anchor moved with the resize (${xBefore} -> ${resized.anchor.x})`)

  // Disposal: no positioning listener survives (a later scroll must not resurrect or move anything).
  await page.evaluate(() => window.disposeAll())
  await page.evaluate(() => { document.getElementById('scroller').scrollTop = 0; window.dispatchEvent(new Event('resize')) })
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher, [data-bloom-slot]').length), 0, 'widget and anchor gone after dispose')
})

test('transcript scroll skips fixed decorations; ancestor scroll and remount still align frost', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => {
    localStorage.setItem('dsh-bloom-season', 'spring') // winter snow draws every frame on its own
    localStorage.setItem('dsh-bloom-variant-ambience-dark', 'matrix')
    const transcript = document.getElementById('transcript')
    transcript.style.height = '200px'
    transcript.style.overflow = 'auto'
    transcript.insertAdjacentHTML('beforeend', '<div style="height:3000px"></div>')
    transcript.insertAdjacentHTML('afterend', '<div class="x_composer"><div class="x_card" style="width:400px;height:80px"></div></div><div style="height:1200px"></div>')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  const aligned = () => page.waitForFunction(() => {
    const layer = document.getElementById('dsh-bloom-composer-frost')
    const box = document.querySelector('.x_card').getBoundingClientRect()
    return layer && !layer.hidden && Math.abs(parseFloat(layer.style.top) - box.top) < 1 &&
      Math.abs(parseFloat(layer.style.width) - box.width) < 1
  })
  await aligned()
  await page.waitForSelector('.dsh-bloom-trigger')
  const counts = await page.evaluate(async () => {
    const transcript = document.getElementById('transcript')
    const raf = window.requestAnimationFrame.bind(window)
    const settle = async () => { for (let i = 0; i < 4; i++) await new Promise(raf) }
    await Promise.all(document.getAnimations().filter(a => Number.isFinite(a.effect.getComputedTiming().endTime))
      .map(a => a.finished.catch(() => {})))
    await settle()
    const counts = { scrolls: 0, rects: 0, lookups: 0, scheduled: 0 }
    transcript.addEventListener('scroll', () => counts.scrolls++)
    const rect = Element.prototype.getBoundingClientRect
    const query = document.querySelector
    const request = window.requestAnimationFrame
    try {
      Element.prototype.getBoundingClientRect = function () {
        if (this.matches('.x_card, .dsh-bloom-trigger, [data-bloom-slot], .dsh-bloom-menu')) counts.rects++
        return rect.call(this)
      }
      document.querySelector = function (selector) {
        if (/aria-modal|_composer/.test(selector)) counts.lookups++
        return query.call(this, selector)
      }
      window.requestAnimationFrame = cb => { counts.scheduled++; return raf(cb) }
      transcript.scrollTop = 120
      await settle()
      const scheduled = counts.scheduled
      // Virtualized rows can change during scroll without replacing the composer.
      transcript.append(document.createElement('article'))
      await settle()
      return { ...counts, scheduled }
    } finally {
      Element.prototype.getBoundingClientRect = rect
      document.querySelector = query
      window.requestAnimationFrame = request
    }
  })
  assert.equal(counts.scrolls, 1)
  assert.equal(counts.lookups, 0)
  assert.equal(counts.scheduled, 0)
  assert.ok(counts.rects <= 1, 'only the DOM mutation may remeasure the composer')
  await page.evaluate(() => { document.getElementById('scroller').scrollTop = 80 })
  await aligned()
  await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<aside><div role="dialog" aria-modal="true"></div></aside>'))
  await page.waitForFunction(() => document.getElementById('dsh-bloom-composer-frost').hidden)
  await page.evaluate(() => document.querySelector('aside').remove())
  await aligned()
  await page.evaluate(() => {
    const card = document.querySelector('.x_card')
    const next = card.cloneNode()
    next.style.width = '520px'
    card.replaceWith(next)
  })
  await aligned()
  await page.evaluate(() => {
    const layer = document.getElementById('dsh-bloom-composer-frost')
    const next = layer.cloneNode()
    next.removeAttribute('style')
    layer.replaceWith(next)
  })
  await aligned()
})

test('menu stays reachable inside a short desktop window (no part below the viewport without scrolling)', async (t) => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1000, height: 700 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.click('.dsh-bloom-trigger')
  const m = await page.evaluate(async () => {
    const menu = document.querySelector('.dsh-bloom-menu')
    // Only finite entrance animations; looping ones (e.g. shimmer) never finish.
    await Promise.all(menu.getAnimations({ subtree: true })
      .filter(a => Number.isFinite(a.effect?.getComputedTiming().endTime)).map(a => a.finished))
    const b = menu.getBoundingClientRect(), cs = getComputedStyle(menu)
    const scrollable = /auto|scroll/.test(cs.overflowY) && menu.scrollHeight > menu.clientHeight
    const last = [...menu.querySelectorAll('button')].filter(node => node.getClientRects().length > 0 && getComputedStyle(node).visibility === 'visible').at(-1)
    if (scrollable) last.scrollIntoView({ block: 'nearest' })
    const lb = last.getBoundingClientRect()
    const hit = document.elementFromPoint(lb.left + lb.width / 2, lb.top + lb.height / 2)
    return { top: b.top, bottom: b.bottom, vh: innerHeight, maxH: cs.maxHeight, overflowY: cs.overflowY, scrollable,
      lastLabel: last.textContent.trim().slice(0, 20), lastReachable: !!hit && last.contains(hit) }
  })
  assert.ok(m.bottom <= m.vh || m.scrollable, `menu bottom ${m.bottom}px exceeds the ${m.vh}px viewport and cannot scroll (${JSON.stringify(m)})`)
  assert.ok(m.lastReachable, `last menu control "${m.lastLabel}" is not clickable (${JSON.stringify(m)})`)
})

test('switcher waits for the overlay and re-anchors when either Slot remounts', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.evaluate(() => window.unmountFixtureSlot('shell.overlay'))
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 0, 'no widget without Bloom\'s overlay container (no body fallback)')
  assert.equal(await page.evaluate(() => document.querySelectorAll('[data-bloom-slot="switcher"]').length), 1, 'anchor remains in the header Slot')
  await page.evaluate(() => window.remountFixtureSlot('shell.overlay'))
  assert.equal(await page.evaluate(() => document.querySelectorAll('[data-fixture-slot="shell.overlay"] .dsh-bloom-switcher').length), 1, 'overlay remount restores exactly one widget')
  assertTriggerOnAnchor(await anchorAndTrigger(page), 'after overlay remount')
  await page.evaluate(() => { window.unmountFixtureSlot('conversation.session.header.utilities'); window.remountFixtureSlot('conversation.session.header.utilities') })
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 1, 'anchor remount keeps one widget')
  assertTriggerOnAnchor(await anchorAndTrigger(page), 'after anchor remount')
})

const activeInfo = page => page.evaluate(() => {
  const a = document.activeElement
  const scope = a?.dataset?.meteorDensity ? 'density:' : a?.dataset?.meteorSpeed ? 'speed:' : a?.dataset?.clock || a?.dataset?.festivalChoice !== undefined ? (a.closest('.dsh-bloom-detail') ? 'decor:' : 'quick-decor:') : a?.dataset?.frost ? (a.closest('.dsh-bloom-detail') ? 'frost:' : 'quick-frost:') : a?.dataset?.edgeGlow ? 'edgeGlow:' : a?.dataset?.updateCheck ? 'updateCheck:' : a?.dataset?.fontScale ? 'fontScale:' : a?.dataset?.lineHeight ? 'lineHeight:' : a?.closest?.('[data-scheme]') ? `${a.closest('[data-scheme]').dataset.scheme}:` : ''
  const label = (a?.getAttribute?.('aria-label') || a?.textContent || '').trim().slice(0, 24)
  return { inMenu: !!a?.closest('.dsh-bloom-menu') || !!a?.closest('.dsh-bloom-detail'), isTrigger: !!a?.closest('.dsh-bloom-trigger'), tag: a?.tagName,
    glass: a?.dataset?.glass ?? null, select: a?.matches?.('.dsh-bloom-rotation__select') ?? false,
    label, stopKey: `${a?.tagName}:${scope}${label}`,
    menuHidden: document.querySelector('.dsh-bloom-menu').hidden }
})

test('keyboard activation of the close button restores focus to the trigger', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.focus('.dsh-bloom-trigger')
  await page.keyboard.press('Enter')
  await page.focus('.dsh-bloom-close')
  await page.keyboard.press('Enter')
  const closed = await activeInfo(page)
  assert.ok(closed.menuHidden, 'close button hides the palette')
  assert.ok(closed.isTrigger, 'keyboard focus returns to the visible trigger')
  await page.keyboard.press('Enter')
  assert.equal((await activeInfo(page)).menuHidden, false, 'Enter can reopen from the restored focus')
})

test('keyboard alone reaches and operates glass and rotation controls; Tab closes only at the boundary', async (t) => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1000, height: 900 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.evaluate(() => { const d = window.fixture.buildDetailEl(); document.querySelector('.dsh-bloom-menu').append(d) })
  await page.focus('.dsh-bloom-trigger')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-menu').hidden), false, 'Enter on trigger opens the menu')

  // Count the panel's visible focusable controls while it is open (palette rows use arrow keys, tabindex -1).
  const expectedStops = await page.evaluate(() => [...document.querySelectorAll('.dsh-bloom-menu button:not([disabled]), .dsh-bloom-menu select, .dsh-bloom-menu a[href], .dsh-bloom-menu [tabindex="0"], .dsh-bloom-detail button:not([disabled]), .dsh-bloom-detail select, .dsh-bloom-detail a[href], .dsh-bloom-detail [tabindex="0"]')]
    .filter(n => n.tabIndex >= 0 && n.getClientRects().length > 0).map(n => {
      const scope = n.dataset?.meteorDensity ? 'density:' : n.dataset?.meteorSpeed ? 'speed:' : n.dataset?.clock || n.dataset?.festivalChoice !== undefined ? (n.closest('.dsh-bloom-detail') ? 'decor:' : 'quick-decor:') : n.dataset?.frost ? (n.closest('.dsh-bloom-detail') ? 'frost:' : 'quick-frost:') : n.dataset?.edgeGlow ? 'edgeGlow:' : n.dataset?.updateCheck ? 'updateCheck:' : n.dataset?.fontScale ? 'fontScale:' : n.dataset?.lineHeight ? 'lineHeight:' : n.closest?.('[data-scheme]') ? `${n.closest('[data-scheme]').dataset.scheme}:` : ''
      return `${n.tagName}:${scope}${(n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 24)}|${n.className}|vis=${getComputedStyle(n).visibility}`
    }))
  const expected = expectedStops.length
  // Walk forward with Tab, recording every stop, until focus leaves the menu.
  const visited = []
  for (let i = 0; i <= expected; i++) {
    await page.keyboard.press('Tab')
    const a = await activeInfo(page)
    if (!a.inMenu) { visited.push(a); break }
    visited.push(a)
    assert.equal(a.menuHidden, false, `Tab inside the panel keeps it open (stop ${i}: ${a.label})`)
  }
  const last = visited.at(-1)
  assert.ok(last.isTrigger && last.menuHidden, `Tab past the last stop closes and returns focus to the trigger (${JSON.stringify(last)})`)
  const glassStops = visited.filter(v => v.glass).map(v => v.glass)
  assert.deepEqual(glassStops, ['frosted', 'matte', 'liquid', 'off'], `all glass choices are Tab stops (${JSON.stringify(visited.map(v => v.label))})`)
  assert.ok(visited.some(v => v.select), 'rotation select is a Tab stop')
  // Opening focuses the active palette row; controls before it in DOM order (the close button) are
  // reached with Shift+Tab. Together the two walks must cover every visible focusable control once.
  await page.focus('.dsh-bloom-trigger')
  await page.keyboard.press('Enter')
  const backward = []
  for (let k = 0; k <= expected; k++) {
    await page.keyboard.press('Shift+Tab')
    const a = await activeInfo(page)
    if (!a.inMenu) { assert.ok(a.isTrigger && a.menuHidden, `Shift+Tab past the first stop closes and focuses the trigger (${JSON.stringify(a)})`); break }
    assert.equal(a.menuHidden, false, `Shift+Tab inside the panel keeps it open (${a.label})`)
    backward.push(a.stopKey)
  }
  const reached = new Set([...visited.slice(0, -1), ].map(v => v.stopKey).concat(backward))
  const want = expectedStops.map(x => x.split('|')[0])
  assert.deepEqual(want.filter(x => !reached.has(x)), [], `unreachable panel controls (forward ${JSON.stringify(visited.map(v => v.stopKey))}, backward ${JSON.stringify(backward)})`)
  assert.equal(new Set(visited.slice(0, -1).map(v => v.stopKey)).size, visited.length - 1, 'forward walk visits no stop twice')

  // Operate the controls by keyboard only.
  await page.focus('.dsh-bloom-trigger')
  await page.keyboard.press('Enter')
  for (let i = 0; i < expected && !(await activeInfo(page)).glass; i++) await page.keyboard.press('Tab')
  while ((await activeInfo(page)).glass !== 'liquid') await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.body.dataset.bloomGlass), 'liquid', 'Enter on a focused glass choice applies it')
  assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-detail [data-glass="liquid"]').getAttribute('aria-checked')), 'true')
  assert.equal((await activeInfo(page)).menuHidden, false, 'activating a glass choice keeps the panel open')

  // Rotation sits in the theme group, above the glass choices.
  for (let i = 0; i < expected && !(await activeInfo(page)).select; i++) await page.keyboard.press('Shift+Tab')
  assert.ok((await activeInfo(page)).select, 'Shift+Tab returns to the rotation select')
  const before = await page.evaluate(() => document.querySelector('.dsh-bloom-detail .dsh-bloom-rotation__select').value)
  // Arrow keys belong to the <select>, not the option list.
  await page.keyboard.press('ArrowDown')
  const after = await activeInfo(page)
  assert.ok(after.select, 'ArrowDown on the rotation select keeps focus on it (not stolen by the palette list)')
  // Headless Chromium on macOS ignores every key sequence on a native <select> (verified on a bare page),
  // so the value change goes through selectOption, which fires the same change event a keyboard pick does.
  // Focus staying on the select above is the part the plugin controls.
  const target = await page.evaluate(cur => [...document.querySelectorAll('.dsh-bloom-detail .dsh-bloom-rotation__select option')].map(o => o.value).find(v => v !== cur), before)
  await page.selectOption('.dsh-bloom-detail .dsh-bloom-rotation__select', target)
  assert.ok((await activeInfo(page)).select && !(await activeInfo(page)).menuHidden, 'changing the interval keeps focus and the panel open')
  const finalValue = await page.evaluate(() => document.querySelector('.dsh-bloom-detail .dsh-bloom-rotation__select').value)
  assert.notEqual(finalValue, before, 'keyboard changed the rotation interval')
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh-bloom-variant-rotation-minutes')), finalValue, 'rotation choice persisted')
  await page.keyboard.press('Escape')
  const esc = await activeInfo(page)
  assert.ok(esc.isTrigger && esc.menuHidden, 'Escape from the select closes the panel and focuses the trigger')

  // Shift+Tab at the first stop also leaves through the boundary.
  await page.keyboard.press('Enter')
  await page.evaluate(() => {
    const m = document.querySelector('.dsh-bloom-menu')
    ;[...m.querySelectorAll('button:not([disabled]), select, a[href], [tabindex="0"]')].filter(n => n.tabIndex >= 0 && n.getClientRects().length > 0)[0].focus()
  })
  await page.keyboard.press('Shift+Tab')
  const back = await activeInfo(page)
  assert.ok(back.isTrigger && back.menuHidden, `Shift+Tab before the first stop closes and focuses the trigger (${JSON.stringify(back)})`)
})

test('account and settings clicks skip closed menu cleanup and document-wide modal scans', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend', '<button id="account">Account</button><div class="x_composer"><div class="x_card" style="width:400px;height:80px"></div></div>')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  await page.waitForSelector('.dsh-bloom-trigger')
  await page.waitForFunction(() => document.getElementById('dsh-bloom-composer-frost')?.hidden === false)
  const result = await page.evaluate(async () => {
    const root = document.querySelector('.dsh-bloom-switcher')
    const menu = root.querySelector('.dsh-bloom-menu')
    const layer = document.getElementById('dsh-bloom-composer-frost')
    const settle = async () => { for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame) }
    await settle()
    const scans = []
    const states = []
    const observer = new MutationObserver(records => { writes += records.length })
    let writes = 0
    observer.observe(menu, { attributes: true, childList: true, subtree: true })
    observer.observe(root.querySelector('.dsh-bloom-trigger'), { attributeFilter: ['aria-expanded'] })
    for (const scope of [document, document.body]) {
      for (const key of ['querySelector', 'querySelectorAll']) {
        const query = scope[key]
        scope[key] = function (sel) {
          if (/aria-modal|dialog|_composer|composer-frost/.test(sel)) scans.push(sel)
          return query.call(this, sel)
        }
      }
    }
    const sample = async () => {
      await settle()
      states.push([getComputedStyle(root).visibility, layer.hidden])
    }
    const account = document.getElementById('account')
    const portal = document.createElement('aside')
    portal.innerHTML = '<button role="menuitem">Settings</button>'
    account.onclick = () => document.body.append(portal)
    portal.firstChild.onclick = e => {
      e.stopPropagation()
      portal.innerHTML = '<section role="dialog" aria-modal="true">Settings</section>'
    }
    account.click()
    await sample()
    portal.firstChild.click()
    await sample()
    portal.firstChild.setAttribute('aria-modal', 'false')
    await sample()
    portal.firstChild.setAttribute('aria-modal', 'true')
    await sample()
    portal.hidden = true
    await sample()
    portal.remove()
    await sample()
    observer.disconnect()
    return { scans, writes, states }
  })
  assert.equal(result.writes, 0)
  assert.deepEqual(result.scans, [])
  assert.deepEqual(result.states, [
    ['visible', false], ['hidden', true], ['visible', false], ['hidden', true],
    // A retained ARIA modal still masks frost, but its hidden ancestor frees the header.
    ['visible', true], ['visible', false],
  ])
  await page.click('.dsh-bloom-trigger')
  await page.evaluate(() => document.getElementById('account').click())
  assert.equal(await page.locator('.dsh-bloom-menu').isVisible(), false, 'outside click still closes an open menu')
})

test('the clock yields as soon as a wide composer mounts and returns when it leaves', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  const clockHidden = hidden => page.waitForFunction(
    want => document.getElementById('dsh-bloom-shichen-clock')?.hidden === want, hidden, { timeout: 2000 })
  await clockHidden(false)
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend', '<div class="x_composer" id="wide"><div class="x_card" style="width:1200px;height:80px"></div></div>')
  })
  await clockHidden(true)
  await page.evaluate(() => {
    document.getElementById('wide').remove()
    window.dispatchEvent(new Event('resize'))
  })
  await clockHidden(false)
})

test('the clock yields while the composer is dragged wider and returns when it narrows', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend', '<div class="x_composer"><div class="x_card" id="card" style="width:400px;height:80px"></div></div>')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  const resizeCard = (width, hidden) => page.evaluate(async width => {
    document.getElementById('card').style.width = width
    for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame)
  }, width)
    .then(() => page.waitForFunction(want => document.getElementById('dsh-bloom-shichen-clock')?.hidden === want, hidden, { timeout: 2000 }))
  await resizeCard('420px', false)
  await resizeCard('1200px', true)
  await resizeCard('420px', false)
  await page.evaluate(() => { document.body.dataset.bloomClock = 'off' })
  await resizeCard('1200px', true)
  await page.evaluate(() => { delete document.body.dataset.bloomClock })
  await page.waitForFunction(() => document.getElementById('dsh-bloom-shichen-clock').dataset.crowded === 'true')
  await resizeCard('1210px', true)
  await resizeCard('420px', false)
})

const resizeAndReadClock = page => page.evaluate(async () => {
  window.dispatchEvent(new Event('resize'))
  await new Promise(requestAnimationFrame)
  return document.getElementById('dsh-bloom-shichen-clock').hidden
})

test('the clock finds a composer whose classes arrive after its empty container', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  assert.equal(await resizeAndReadClock(page), false)
  await page.evaluate(async () => {
    document.body.insertAdjacentHTML('beforeend', '<div id="wrap"><div id="inner" style="width:1200px;height:80px"></div></div>')
    await new Promise(requestAnimationFrame)
    document.getElementById('wrap').className = 'x_composer'
    document.getElementById('inner').className = 'x_card'
  })
  assert.equal(await resizeAndReadClock(page), true)
})

test('the clock drops a retained composer that lost its class and measures the live one', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.evaluate(() => document.body.insertAdjacentHTML('beforeend',
    '<div class="x_composer" id="old"><div class="x_card" style="width:400px;height:80px"></div></div>' +
    '<div class="x_composer" id="new"><div class="x_card" style="width:1200px;height:80px"></div></div>'))
  assert.equal(await resizeAndReadClock(page), false)
  await page.evaluate(() => { document.getElementById('old').className = 'x_archived' })
  assert.equal(await resizeAndReadClock(page), true)
})

for (const kind of ['aria-modal', 'dialog']) {
  test(`host ${kind} hides the widget and closes the menu, then the widget recovers on its anchor`, async (t) => {
    const page = await setupPage(t)
    await page.setViewportSize({ width: 1000, height: 700 })
    await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
    await page.click('.dsh-bloom-trigger')
    assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-menu').hidden), false)
    const hitTrigger = () => page.evaluate(() => {
      const b = document.querySelector('.dsh-bloom-trigger').getBoundingClientRect()
      return !!document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest('.dsh-bloom-trigger')
    })

    await page.evaluate(k => {
      const retained = document.createElement('div')
      retained.setAttribute('role', 'dialog')
      retained.setAttribute('aria-modal', 'true')
      retained.hidden = true
      document.body.append(retained)
      const m = k === 'dialog' ? document.createElement('dialog') : document.createElement('div')
      m.id = 'host-modal'
      m.textContent = 'Host settings'
      if (k === 'dialog') { document.body.append(m); m.showModal() }
      else { m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.style.cssText = 'position:fixed;inset:200px;background:#fff'; document.body.append(m) }
    }, kind)
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.dsh-bloom-switcher')).visibility === 'hidden')
    assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-menu').hidden), true, 'open menu is closed under a modal')
    assert.equal(await hitTrigger(), false, 'hidden trigger cannot be hit while the modal is open')
    // visibility:hidden keeps layout, so the trigger keeps its size and the anchor is not collapsed.
    const dims = await page.evaluate(() => { const b = document.querySelector('.dsh-bloom-trigger').getBoundingClientRect(); return [b.width, b.height] })
    assert.ok(dims[0] > 0 && dims[1] > 0, `trigger keeps its dimensions while hidden (${dims})`)
    assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 1, 'no remount or duplicate while hidden')

    await page.evaluate(k => { const m = document.getElementById('host-modal'); if (k === 'dialog') m.close(); m.remove() }, kind)
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.dsh-bloom-switcher')).visibility === 'visible')
    assertTriggerOnAnchor(await anchorAndTrigger(page), `after ${kind} closes`)
    assert.equal(await hitTrigger(), true, 'trigger is hittable again')
    await page.click('.dsh-bloom-trigger')
    assert.equal(await page.evaluate(() => document.querySelector('.dsh-bloom-menu').hidden), false, 'menu reopens after recovery')
    assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length), 1)
  })
}

test('re-enabling after teardown restores styles, switcher and listeners correctly', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  await page.evaluate(() => window.disposeAll())

  // Re-enable
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))

  const reStyles = await page.evaluate(() => document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length)
  const reSwitcher = await page.evaluate(() => document.querySelectorAll('.dsh-bloom-switcher').length)
  const reBodyVariant = await page.evaluate(() => document.body.dataset.bloomVariant)
  assert.equal(reStyles, 5, 'all 5 css styles re-injected on re-enable')
  assert.equal(reSwitcher, 1, 'switcher re-mounted on re-enable')
  assert.ok(reBodyVariant, 'body has bloom variant on re-enable')

  // Final teardown
  await page.evaluate(() => window.disposeAll())
  const finalStyles = await page.evaluate(() => document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length)
  assert.equal(finalStyles, 0, 'clean after second teardown')
})

test('teardown cancels and prevents timers or observers from executing or leaking', async (t) => {
  const page = await setupPage(t)
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))

  // Observers should exist
  assert.equal(await page.evaluate(() => !!window.__dshBloomThinkObserver__), true, 'think observer running')

  // Now dispose
  await page.evaluate(() => window.disposeAll())

  // Observers disconnected and cleared
  assert.equal(await page.evaluate(() => window.__dshBloomThinkObserver__), undefined, 'think observer undefined')
  assert.equal(await page.evaluate(() => window.__dshBloomObserver__), undefined, 'bloom observer undefined')
  assert.equal(await page.evaluate(() => window.__dshBloomGlassOff__), undefined, 'glass off undefined')

  // Verify DOM mutations don't trigger marks after disposal
  await page.evaluate(() => {
    const div = document.createElement('div')
    div.innerHTML = '<think>some reasoning</think>'
    document.body.appendChild(div)
  })
  // Give throttled scheduler a moment
  await page.waitForTimeout(400)
  const thinkMarked = await page.evaluate(() => document.querySelectorAll('[data-bloom-think]').length)
  assert.equal(thinkMarked, 0, 'no think tags marked after disposal')
})

test('material and per-scheme backgrounds remain independent through UI changes and reload', async t => {
  const page = await setupPage(t)
  await page.clock.setFixedTime(new Date(2027, 0, 12, 21, 28))
  await page.evaluate(() => window.applyModule(window.mockLocale))
  // 细节行已迁到设置页：测试自挂一份到安全位置（避开 switcher 命中区）
  await page.evaluate(() => {
    const d = window.fixture.buildDetailEl()
    // corner 座在右侧、菜单占 ~587–899px：detail 挂左侧安全区，别被菜单盖住
    d.style.cssText = 'position:fixed;left:20px;top:120px;bottom:0;overflow:auto;z-index:200'
    document.body.append(d)
  })
  const menu = page.locator('.dsh-bloom-menu')
  const open = async () => { if (await menu.isHidden()) await page.click('.dsh-bloom-trigger') }
  const state = () => page.evaluate(() => ({
    dark: document.body.hasAttribute('data-ds-dark-theme'),
    material: document.body.dataset.bloomGlass,
    light: document.body.dataset.bloomAmbienceLight,
    darkBackground: document.body.dataset.bloomAmbienceDark,
  }))
  await open()
  // The scheme is applied inside a view transition, so it lands after the click returns.
  // 质感四选一：2026-11-21 设置页改版后文字进了 aria-label，按标签断言。
  // 2026-12-05 新增「关闭玻璃」性能档（#146/#158）。
  assert.deepEqual(await page.locator('.dsh-bloom-detail [data-glass]').evaluateAll(
    els => els.map(el => el.getAttribute('aria-label'))), ['毛玻璃', '磨砂玻璃', '液态玻璃', '关闭玻璃'])
  assert.deepEqual(await page.locator('.dsh-bloom-detail [data-scheme="dark"] [data-preset]').evaluateAll(
    els => els.map(el => el.getAttribute('aria-label'))), ['漫天星辰', '代码矩阵', '满城烟火', '不显示'])
  assert.equal(await page.locator('.dsh-bloom-detail .dsh-bloom-callout a[href*="feature_request.yml"]').count(), 1)
  await menu.locator('[data-mode="light"]').click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  await page.locator('.dsh-bloom-detail [data-glass="matte"]').click()
  await page.locator('.dsh-bloom-detail [data-scheme="light"] [data-preset="wash"]').click()
  assert.deepEqual(await state(), { dark: false, material: 'matte', light: 'wash', darkBackground: 'galaxy' })
  await menu.locator('[data-mode="dark"]').click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await page.locator('.dsh-bloom-detail [data-scheme="dark"] [data-preset="matrix"]').click()
  assert.deepEqual(await state(), { dark: true, material: 'matte', light: 'wash', darkBackground: 'matrix' })
  await page.locator('.dsh-bloom-detail [data-scheme="dark"] [data-preset="fireworks"]').click()
  assert.deepEqual(await state(), { dark: true, material: 'matte', light: 'wash', darkBackground: 'fireworks' })
  await page.locator('.dsh-bloom-detail [data-scheme="dark"] [data-preset="galaxy"]').click()
  assert.deepEqual(await state(), { dark: true, material: 'matte', light: 'wash', darkBackground: 'galaxy' })
  await menu.locator('[data-mode="light"]').click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  assert.deepEqual(await state(), { dark: false, material: 'matte', light: 'wash', darkBackground: 'galaxy' })
  await page.locator('.dsh-bloom-detail [data-glass="liquid"]').click()
  await menu.locator('[data-mode="dark"]').click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  assert.deepEqual(await state(), { dark: true, material: 'liquid', light: 'wash', darkBackground: 'galaxy' })
  await page.reload()
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => window.applyModule())
  assert.deepEqual(await state(), { dark: true, material: 'liquid', light: 'wash', darkBackground: 'galaxy' })
  await open()
  await menu.locator('[data-mode="light"]').click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  assert.deepEqual(await state(), { dark: false, material: 'liquid', light: 'wash', darkBackground: 'galaxy' })

  // Seasonal frost chrome updates cleanly on open without disturbing menu box or focus
  await page.evaluate(() => {
    document.body.dataset.bloomSeasonOverride = 'winter'
    document.body.dataset.bloomDaypartOverride = 'night'
  })
  await page.click('.dsh-bloom-close')
  await open()
  const frost = await page.evaluate(() => {
    const m = document.querySelector('.dsh-bloom-menu')
    const after = getComputedStyle(m, '::after')
    const before = getComputedStyle(m, '::before')
    const head = m.querySelector('.dsh-bloom-head')?.getBoundingClientRect()
    const pill = m.querySelector('[data-season-pill]')?.getBoundingClientRect()
    return {
      season: m.dataset.bloomSeason,
      daypart: m.dataset.bloomDaypart,
      pillText: m.querySelector('[data-season-pill]')?.textContent?.trim(),
      beforeOpacity: before.opacity,
      afterImage: after.backgroundImage,
      pillFitsHead: !!(head && pill && pill.right <= head.right + 1 && pill.height <= head.height),
    }
  })
  assert.equal(frost.season, 'winter')
  assert.equal(frost.daypart, 'night')
  assert.match(frost.pillText, /冬凝|Winter/)
  assert.equal(frost.beforeOpacity, '1')
  assert.match(frost.afterImage, /data:image\/svg\+xml/)
  assert.equal(frost.pillFitsHead, true)

  // The quick panel picks a season (or none) and shares its choice with the settings page.
  await page.evaluate(() => { delete document.body.dataset.bloomSeasonOverride })
  const seasonState = () => page.evaluate(() => {
    const m = document.querySelector('.dsh-bloom-menu')
    return {
      checked: [...m.querySelectorAll('[data-frost][aria-checked="true"]')].map(b => b.dataset.frost).join(),
      season: m.dataset.bloomSeason, off: document.body.getAttribute('data-bloom-frost'),
      stored: localStorage.getItem('dsh-bloom-season'), art: getComputedStyle(m, '::after').backgroundImage,
      rim: getComputedStyle(m, '::before').display,
    }
  })
  assert.equal((await seasonState()).checked, 'auto')
  const artwork = new Set(), pills = new Set()
  for (const season of ['spring', 'summer', 'autumn', 'winter']) {
    await menu.locator(`[data-frost="${season}"]`).click()
    const now = await seasonState()
    assert.deepEqual([now.checked, now.season, now.stored, now.off], [season, season, season, null])
    assert.notEqual(now.art, 'none', `${season} changes the glass edge`)
    artwork.add(now.art)
    pills.add(await menu.locator('[data-season-pill]').evaluate(n => getComputedStyle(n).color))
  }
  assert.equal(artwork.size, 4, 'every season has its own edge')
  assert.equal(pills.size, 4, 'the season label follows the edge')
  await menu.locator('[data-frost="off"]').click()
  const offState = await seasonState()
  assert.deepEqual([offState.checked, offState.off, offState.rim], ['off', 'off', 'none'])
  assert.equal(await menu.isVisible(), true, 'choosing keeps the panel open')
  assert.equal(await menu.locator('.dsh-bloom-season-pill__season').isVisible(), true, 'the label names the real season even while the edge is off')
  assert.equal(await menu.locator('[data-shichen]').isVisible(), true, 'the time stays')
  await menu.locator('[data-frost="auto"]').focus(); await page.keyboard.press('Enter')
  assert.deepEqual([(await seasonState()).checked, (await seasonState()).stored], ['auto', null])
  await page.evaluate(() => { document.body.dataset.bloomSeasonChoice = 'autumn' })
  await page.click('.dsh-bloom-close'); await open()
  assert.equal((await seasonState()).checked, 'autumn', 'a change made in settings shows on the next open')
})

test('the clock has its own switch: it survives season off, persists, and stays in sync with the panel', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.evaluate(() => window.applyModule(window.mockLocale, window.mockTheme))
  const clockHidden = hidden => page.waitForFunction(
    want => document.getElementById('dsh-bloom-shichen-clock')?.hidden === want, hidden, { timeout: 2000 })
  await clockHidden(false)
  const corner = await page.locator('#dsh-bloom-shichen-clock').boundingBox()
  assert.deepEqual([corner.x + corner.width, corner.y + corner.height], [1258, 878], 'the clock sits in the bottom-right corner')
  await page.click('.dsh-bloom-trigger')
  await page.click('.dsh-bloom-menu [data-frost="off"]')
  await clockHidden(false)
  assert.equal(await page.locator('#dsh-bloom-shichen-clock').isVisible(), true)
  await page.click('.dsh-bloom-menu [data-clock="off"]')
  await clockHidden(true)
  assert.equal(await page.getAttribute('.dsh-bloom-menu [data-clock="off"]', 'aria-checked'), 'true')
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh-bloom-clock')), 'off')
  await page.click('.dsh-bloom-menu [data-clock="on"]')
  await clockHidden(false)
  await page.setViewportSize({ width: 1000, height: 900 })
  await clockHidden(true)
  assert.match(await page.textContent('.dsh-bloom-menu [data-note="clock"]'), /tucked away|暂时收起/)
  await page.setViewportSize({ width: 1280, height: 900 })
  await clockHidden(false)
  assert.doesNotMatch(await page.textContent('.dsh-bloom-menu [data-note="clock"]'), /tucked away|暂时收起/)
})

test('glass off replaces the background and season choices with a reason and stops their layers', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.evaluate(() => {
    document.body.setAttribute('data-ds-dark-theme', '')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  await page.click('.dsh-bloom-trigger')
  const choice = page.locator('.dsh-bloom-menu .dsh-bloom-ambience-choice[data-scheme="dark"]')
  const note = page.locator('.dsh-bloom-menu [data-note="decor"]')
  await page.click('.dsh-bloom-menu [data-ambience="fireworks"]')
  const canvasWidth = () => page.evaluate(() => document.querySelector('#dsh-bloom-fireworks canvas')?.width ?? 0)
  await page.waitForFunction(() => document.querySelector('#dsh-bloom-fireworks canvas')?.width > 0)
  assert.equal(await note.isVisible(), false)
  await page.evaluate(() => { document.body.dataset.bloomGlass = 'solid' })
  await page.waitForFunction(() => document.querySelector('#dsh-bloom-fireworks canvas').width === 0)
  await page.click('.dsh-bloom-close')
  await page.click('.dsh-bloom-trigger')
  assert.equal(await choice.isVisible(), false)
  assert.equal(await page.locator('.dsh-bloom-menu .dsh-bloom-season-choice__row').isVisible(), false)
  assert.equal(await note.isVisible(), true)
  assert.equal(await canvasWidth(), 0)
})

test('the panel re-reads a background that was changed elsewhere', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => {
    document.body.setAttribute('data-ds-dark-theme', '')
    window.applyModule(window.mockLocale, window.mockTheme)
    localStorage.setItem('dsh-bloom-variant-ambience-dark', 'matrix')
  })
  await page.click('.dsh-bloom-trigger')
  assert.equal(await page.getAttribute('.dsh-bloom-menu [data-ambience="matrix"]', 'aria-checked'), 'true')
})

test('festival effects stack on the season scene and neither replaces the other', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend', '<div class="x_composer" style="position:fixed;left:100px;top:600px"><div class="x_card" style="width:640px;height:90px"></div></div>')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  const scene = (festival, hidden) => page.waitForFunction(([festival, hidden]) => {
    const el = document.getElementById('dsh-bloom-season-scene')
    return el && el.hidden === hidden && (hidden || (el.dataset.bloomFestival ?? '') === festival)
  }, [festival, hidden], { timeout: 2000 })
  await page.click('.dsh-bloom-trigger')
  const select = page.locator('.dsh-bloom-menu [data-festival-choice]')
  await select.selectOption('spring_festival')
  await scene('spring_festival', false)
  const falling = (sel) => page.locator(`#dsh-bloom-season-scene ${sel}`).count()
  // 冬天过节：雪照下、雪照积，灯笼只是加上去
  await page.click('.dsh-bloom-menu [data-frost="winter"]')
  await page.waitForFunction(() => document.getElementById('dsh-bloom-season-scene').dataset.bloomSeason === 'winter')
  await scene('spring_festival', false)
  assert.ok(await falling('.ss-flake') > 0)
  const crownAlpha = (x, fromBottom) => page.evaluate(([x, fromBottom]) => {
    const cv = document.querySelector('#dsh-bloom-season-scene canvas')
    const k = cv.width / cv.clientWidth
    return cv.getContext('2d').getImageData(x * k, cv.height - fromBottom * k, 1, 1).data[3]
  }, [x, fromBottom])
  assert.ok(await crownAlpha(320, 2) > 0, 'snow bank missing')
  assert.ok(await crownAlpha(602, 40) > 0, 'lantern missing')
  await page.click('.dsh-bloom-menu [data-frost="summer"]')
  await scene('spring_festival', false)
  assert.equal(await falling('.ss-flake'), 0)
  await page.click('.dsh-bloom-menu [data-frost="off"]')
  await scene('spring_festival', false)
  assert.equal(await page.locator('#dsh-bloom-season-scene canvas').first().isVisible(), true)
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh-bloom-festival')), 'spring_festival')
  await select.selectOption('off')
  await scene('', true)
  await page.click('.dsh-bloom-menu [data-frost="summer"]')
  await scene('', false)
})

test('firecrackers hang on the sidebar edge, burst on click, regrow, and yield when there is no gutter', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.evaluate(() => {
    localStorage.setItem('dsh-bloom-festival', 'spring_festival')
    document.body.insertAdjacentHTML('beforeend', `<div class="x_sidebarCol" style="position:fixed;left:0;top:0;width:200px;height:900px"></div>
      <div class="x_composer" style="position:fixed;left:250px;top:700px"><div class="x_card" id="card" style="width:640px;height:90px"></div></div>`)
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  const festoon = page.locator('#dsh-bloom-sidebar-festoon')
  await festoon.waitFor({ state: 'visible' })
  const box = await festoon.boundingBox()
  assert.deepEqual([box.x, box.height], [200, 320], 'the string covers only the upper sidebar edge')
  await festoon.click()
  assert.equal(await festoon.getAttribute('data-lit'), 'true')
  await page.waitForFunction(() => !document.getElementById('dsh-bloom-sidebar-festoon').dataset.lit, null, { timeout: 7000 })
  await page.evaluate(() => { document.querySelector('.x_composer').style.left = '210px' })
  await festoon.waitFor({ state: 'hidden' })
  await page.evaluate(() => { document.querySelector('.x_composer').style.left = '250px' })
  await festoon.waitFor({ state: 'visible' })
  await page.evaluate(() => { document.body.dataset.bloomMotion = 'off'; localStorage.setItem('dsh-bloom-motion', 'off') })
  await page.waitForFunction(() => document.getElementById('dsh-bloom-sidebar-festoon').disabled)
  await page.evaluate(() => { document.body.dataset.bloomFestivalChoice = 'off' })
  await festoon.waitFor({ state: 'hidden' })
})

test('winter snow fills the screen, calms the night sky, and frees its canvas when it stops', async t => {
  const page = await setupPage(t)
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.evaluate(() => {
    localStorage.setItem('dsh-bloom-season', 'winter')
    document.body.setAttribute('data-ds-dark-theme', '')
    window.applyModule(window.mockLocale, window.mockTheme)
    window.snow = document.getElementById('dsh-bloom-snowfall')
    document.body.dataset.bloomAmbienceDark = 'galaxy'
  })
  const snowWidth = width => page.waitForFunction(want => window.snow.width === want, width, { timeout: 2000 })
  const meteors = () => page.evaluate(() =>
    [...document.querySelectorAll('.dsh-bloom-sparkles > .s-met')].filter(m => getComputedStyle(m).display !== 'none').length)
  await snowWidth(1280)
  const halvesWithSnow = () => page.evaluate(() => {
    const { data, width, height } = window.snow.getContext('2d').getImageData(0, 0, window.snow.width, window.snow.height)
    const painted = [false, false]
    for (let i = 3; i < data.length; i += 4) if (data[i]) painted[Math.floor(i / 4 / width) < height / 2 ? 0 : 1] = true
    return painted.every(Boolean)
  })
  await page.waitForTimeout(200)
  assert.equal(await halvesWithSnow(), true, 'snow falls over the whole height, not only above the composer')
  assert.equal(await page.evaluate(() => getComputedStyle(window.snow).pointerEvents), 'none')
  const inOverlay = () => page.evaluate(() => Boolean(window.snow.closest('.dsh-bloom-overlay')))
  assert.equal(await inOverlay(), true, 'outside the overlay the app would cover the snow')
  await page.evaluate(() => window.unmountFixtureSlot('shell.overlay'))
  await snowWidth(0)
  await page.evaluate(() => window.remountFixtureSlot('shell.overlay'))
  await snowWidth(1280)
  assert.equal(await inOverlay(), true, 'snow returns with a late overlay')
  assert.equal(await meteors(), 1, 'a snowy sky keeps one occasional meteor')
  await page.evaluate(() => { document.body.dataset.bloomSeasonChoice = 'spring' })
  await snowWidth(0)
  assert.equal(await page.locator('#dsh-bloom-snowfall').count(), 0)
  assert.equal(await meteors(), 40, 'the stored meteor density returns with the clear sky')
  await page.evaluate(() => { document.body.dataset.bloomSeasonChoice = 'winter' })
  await snowWidth(1280)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await snowWidth(0)
})

test('the clock and the label name the real date even when another season is pinned', async t => {
  const page = await setupPage(t)
  await page.clock.setFixedTime(new Date(2027, 0, 12, 21, 28))
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.evaluate(() => {
    localStorage.setItem('dsh-bloom-season', 'spring')
    window.applyModule(window.mockLocale, window.mockTheme)
  })
  const clock = page.locator('#dsh-bloom-shichen-clock .sc-sub')
  await clock.waitFor()
  assert.match(await clock.textContent(), /^(冬|Winter) · /)
  await page.click('.dsh-bloom-trigger')
  assert.match(await page.textContent('[data-season-pill]'), /冬凝|Winter/)
  assert.equal(await page.getAttribute('.dsh-bloom-menu [data-frost="spring"]', 'aria-checked'), 'true')
})
