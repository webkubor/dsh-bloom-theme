import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
    contents: `
      import { applyMotion } from './src/dom.ts'
      import { initFireworks, FIREWORKS_ID } from './src/fireworks.ts'
      import { initSidebarFestoon, SIDEBAR_FESTOON_ID } from './src/sidebar-festoon.ts'
      window.api = { applyMotion, initFireworks, FIREWORKS_ID, initSidebarFestoon, SIDEBAR_FESTOON_ID }
    `,
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
test.after(() => browser.close())

async function openFixture(t, bodyAttrs, html) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 760 } })
  t.after(() => page.close())
  await page.route('**/*', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html><html><head><style>
      html, body { margin: 0; width: 100%; height: 100%; }
      ._header_x { position: fixed; top: 0; left: 240px; right: 0; height: 48px; }
      ._sidebarCol_x { position: fixed; top: 0; left: 0; width: 240px; height: 100vh; }
      ._composer_x { position: fixed; left: 420px; bottom: 24px; width: 520px; height: 120px; }
      ._card_x { width: 100%; height: 100%; }
    </style></head><body ${bodyAttrs}>${html}</body></html>`,
  }))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  return page
}

test('fireworks pauses on blur, resumes on focus, and follows reduced-motion and motion-off toggles', async (t) => {
  const page = await openFixture(
    t,
    'data-ds-dark-theme data-bloom-ambience-dark="fireworks"',
    '<div class="dsh-bloom-overlay"></div>',
  )

  await page.evaluate(() => {
    window.clearCount = 0
    window.storageReads = 0
    window.matchMediaCalls = 0
    const orig = CanvasRenderingContext2D.prototype.clearRect
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas?.closest(`#${window.api.FIREWORKS_ID}`)) window.clearCount++
      return orig.apply(this, args)
    }
    window.disposeFireworks = window.api.initFireworks()
    const origGetItem = Storage.prototype.getItem
    Storage.prototype.getItem = function (...args) {
      window.storageReads++
      return origGetItem.apply(this, args)
    }
    const origMatchMedia = window.matchMedia.bind(window)
    window.matchMedia = function (...args) {
      window.matchMediaCalls++
      return origMatchMedia(...args)
    }
  })

  await page.waitForFunction(() => window.clearCount >= 5)
  const hotLoopReads = await page.evaluate(() => ({
    storageReads: window.storageReads,
    matchMediaCalls: window.matchMediaCalls,
  }))
  assert.deepEqual(hotLoopReads, { storageReads: 0, matchMediaCalls: 0 })

  // Window blur stops drawing and releases canvas backing store.
  await page.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    window.clearCount = 0
  })
  await page.waitForTimeout(220)
  const blurred = await page.evaluate(() => {
    const cv = document.querySelector(`#${window.api.FIREWORKS_ID} canvas`)
    return { clears: window.clearCount, w: cv?.width ?? -1, h: cv?.height ?? -1 }
  })
  assert.deepEqual(blurred, { clears: 0, w: 0, h: 0 })

  // Window focus resumes drawing.
  await page.evaluate(() => { window.dispatchEvent(new Event('focus')) })
  await page.waitForFunction(() => window.clearCount >= 3)

  // System reduced-motion stops drawing; returning to no-preference resumes it.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => { window.clearCount = 0 })
  await page.waitForTimeout(220)
  const reduced = await page.evaluate(() => {
    const cv = document.querySelector(`#${window.api.FIREWORKS_ID} canvas`)
    return { clears: window.clearCount, w: cv?.width ?? -1, h: cv?.height ?? -1 }
  })
  assert.deepEqual(reduced, { clears: 0, w: 0, h: 0 })

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForFunction(() => window.clearCount >= 3)

  // Bloom motion-off stops drawing; re-enabling motion resumes it.
  await page.evaluate(() => { window.api.applyMotion(false) })
  await page.waitForFunction(() => document.querySelector(`#${window.api.FIREWORKS_ID} canvas`)?.width === 0)
  await page.evaluate(() => { window.clearCount = 0 })
  await page.waitForTimeout(220)
  assert.equal(await page.evaluate(() => window.clearCount), 0)

  await page.evaluate(() => { window.api.applyMotion(true) })
  await page.waitForFunction(() => window.clearCount >= 3)

  // Returning to no-preference while blurred must stay paused until focus.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => { window.dispatchEvent(new Event('blur')) })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.evaluate(() => { window.clearCount = 0 })
  await page.waitForTimeout(220)
  assert.equal(await page.evaluate(() => window.clearCount), 0)
  await page.evaluate(() => { window.dispatchEvent(new Event('focus')) })
  await page.waitForFunction(() => window.clearCount >= 3)

  // Dynamic forced-colors: active and prefers-contrast: more stop fireworks and release canvas, then recover when turned off.
  await page.emulateMedia({ forcedColors: 'active' })
  await page.waitForFunction(() => document.querySelector(`#${window.api.FIREWORKS_ID} canvas`)?.width === 0)
  await page.evaluate(() => { window.clearCount = 0 })
  await page.waitForTimeout(220)
  assert.equal(await page.evaluate(() => window.clearCount), 0)

  await page.emulateMedia({ forcedColors: 'none' })
  await page.waitForFunction(() => window.clearCount >= 3)

  await page.emulateMedia({ contrast: 'more' })
  await page.waitForFunction(() => document.querySelector(`#${window.api.FIREWORKS_ID} canvas`)?.width === 0)
  await page.evaluate(() => { window.clearCount = 0 })
  await page.waitForTimeout(220)
  assert.equal(await page.evaluate(() => window.clearCount), 0)

  await page.emulateMedia({ contrast: 'no-preference' })
  await page.waitForFunction(() => window.clearCount >= 3)

  await page.evaluate(() => {
    window.disposeFireworks()
    window.clearCount = 0
  })
  await page.emulateMedia({ forcedColors: 'active', contrast: 'more', reducedMotion: 'reduce' })
  await page.emulateMedia({ forcedColors: 'none', contrast: 'no-preference', reducedMotion: 'no-preference' })
  await page.waitForTimeout(180)
  const afterDispose = await page.evaluate(() => ({
    clears: window.clearCount,
    layer: document.getElementById(window.api.FIREWORKS_ID),
  }))
  assert.deepEqual(afterDispose, { clears: 0, layer: null })
})

test('sidebar festoon stops active blast and restores static canvas on blur, motion-off, and reduced-motion', async (t) => {
  const page = await openFixture(
    t,
    'data-bloom-festival-override="spring_festival"',
    '<header class="_header_x"></header><aside class="_sidebarCol_x"></aside><div class="_composer_x"><div class="_card_x"></div></div><div class="dsh-bloom-overlay"></div>',
  )

  const baseline = await page.evaluate(() => {
    window.festoonPaints = 0
    const orig = CanvasRenderingContext2D.prototype.clearRect
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      if (this.canvas?.closest(`#${window.api.SIDEBAR_FESTOON_ID}`)) window.festoonPaints++
      return orig.apply(this, args)
    }
    window.disposeFestoon = window.api.initSidebarFestoon()
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    const cv = el.querySelector('canvas')
    return { hidden: el.hidden, disabled: el.disabled, lit: el.hasAttribute('data-lit'), dataUrl: cv.toDataURL() }
  })
  assert.equal(baseline.hidden, false)
  assert.equal(baseline.disabled, false)
  assert.equal(baseline.lit, false)

  const ignite = async () => {
    await page.evaluate(() => {
      window.festoonPaints = 0
      document.getElementById(window.api.SIDEBAR_FESTOON_ID).click()
    })
    await page.waitForFunction((initialUrl) => {
      const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
      const cv = el.querySelector('canvas')
      return el.dataset.lit === 'true' && window.festoonPaints >= 2 && cv.toDataURL() !== initialUrl
    }, baseline.dataUrl)
  }

  // 1. Window blur while blasting stops rAF, clears data-lit, and restores static canvas without per-frame storage/matchMedia reads.
  await page.evaluate(() => {
    window.festoonStorageReads = 0
    window.festoonMatchMediaCalls = 0
    const origGetItem = Storage.prototype.getItem
    Storage.prototype.getItem = function (...args) {
      window.festoonStorageReads++
      return origGetItem.apply(this, args)
    }
    const origMatchMedia = window.matchMedia.bind(window)
    window.matchMedia = function (...args) {
      window.festoonMatchMediaCalls++
      return origMatchMedia(...args)
    }
  })
  await ignite()
  const blastReads = await page.evaluate(() => ({
    storageReads: window.festoonStorageReads,
    matchMediaCalls: window.festoonMatchMediaCalls,
  }))
  assert.deepEqual(blastReads, { storageReads: 0, matchMediaCalls: 0 })
  await page.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    window.festoonPaints = 0
  })
  await page.waitForTimeout(180)
  const afterBlur = await page.evaluate(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return { lit: el.hasAttribute('data-lit'), paints: window.festoonPaints, dataUrl: el.querySelector('canvas').toDataURL() }
  })
  assert.deepEqual(afterBlur, { lit: false, paints: 0, dataUrl: baseline.dataUrl })

  // Focus allows igniting again.
  await page.evaluate(() => { window.dispatchEvent(new Event('focus')) })

  // 2. Bloom motion-off while blasting stops rAF, clears data-lit, disables button, and restores static canvas.
  await ignite()
  await page.evaluate(() => { window.api.applyMotion(false) })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return !el.hasAttribute('data-lit') && el.disabled
  })
  await page.evaluate(() => { window.festoonPaints = 0 })
  await page.waitForTimeout(180)
  const afterMotionOff = await page.evaluate(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return { lit: el.hasAttribute('data-lit'), disabled: el.disabled, paints: window.festoonPaints, dataUrl: el.querySelector('canvas').toDataURL() }
  })
  assert.deepEqual(afterMotionOff, { lit: false, disabled: true, paints: 0, dataUrl: baseline.dataUrl })

  // Re-enabling motion re-enables button.
  await page.evaluate(() => { window.api.applyMotion(true) })
  await page.waitForFunction(() => !document.getElementById(window.api.SIDEBAR_FESTOON_ID).disabled)

  // 3. System reduced-motion while blasting stops rAF, clears data-lit, disables button, and restores static canvas.
  await ignite()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return !el.hasAttribute('data-lit') && el.disabled
  })
  await page.evaluate(() => { window.festoonPaints = 0 })
  await page.waitForTimeout(180)
  const afterReduce = await page.evaluate(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return { lit: el.hasAttribute('data-lit'), disabled: el.disabled, paints: window.festoonPaints, dataUrl: el.querySelector('canvas').toDataURL() }
  })
  assert.deepEqual(afterReduce, { lit: false, disabled: true, paints: 0, dataUrl: baseline.dataUrl })

  // Returning to no-preference re-enables button.
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForFunction(() => !document.getElementById(window.api.SIDEBAR_FESTOON_ID).disabled)

  // 4. Dynamic forced-colors: active and prefers-contrast: more hide festoon and stop active blast, then recover when turned off.
  await ignite()
  await page.emulateMedia({ forcedColors: 'active' })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return el.hidden && !el.hasAttribute('data-lit')
  })
  await page.evaluate(() => { window.festoonPaints = 0 })
  await page.waitForTimeout(180)
  assert.equal(await page.evaluate(() => window.festoonPaints), 0)

  await page.emulateMedia({ forcedColors: 'none' })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return !el.hidden && !el.disabled
  })

  await ignite()
  await page.emulateMedia({ contrast: 'more' })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return el.hidden && !el.hasAttribute('data-lit')
  })
  await page.evaluate(() => { window.festoonPaints = 0 })
  await page.waitForTimeout(180)
  assert.equal(await page.evaluate(() => window.festoonPaints), 0)

  await page.emulateMedia({ contrast: 'no-preference' })
  await page.waitForFunction(() => {
    const el = document.getElementById(window.api.SIDEBAR_FESTOON_ID)
    return !el.hidden && !el.disabled
  })

  await page.evaluate(() => {
    window.disposeFestoon()
    window.festoonPaints = 0
  })
  await page.emulateMedia({ forcedColors: 'active', contrast: 'more', reducedMotion: 'reduce' })
  await page.emulateMedia({ forcedColors: 'none', contrast: 'no-preference', reducedMotion: 'no-preference' })
  await page.waitForTimeout(180)
  const afterDispose = await page.evaluate(() => ({
    paints: window.festoonPaints,
    el: document.getElementById(window.api.SIDEBAR_FESTOON_ID),
  }))
  assert.deepEqual(afterDispose, { paints: 0, el: null })
})
