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
      import { initSeasonScene, SEASON_SCENE_ID } from './src/season-scene.ts'
      import { seasonSceneCSS } from './src/css/season-scene.ts'
      window.api = { applyMotion, initSeasonScene, SEASON_SCENE_ID, css: seasonSceneCSS() }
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

async function openFixture(t, { attrs = '', at, reducedMotion } = {}) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 760 } })
  t.after(() => page.close())
  if (reducedMotion) await page.emulateMedia({ reducedMotion })
  if (at) await page.clock.install({ time: at })
  await page.route('**/*', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html><html><head><style>
      ._composer_x { position: fixed; left: 420px; bottom: 24px; width: 520px; height: 120px; }
      ._card_x { width: 100%; height: 100%; }
    </style></head><body data-ds-dark-theme ${attrs}>
      <div class="_composer_x"><div class="_card_x"><textarea></textarea></div></div>
      <div class="dsh-bloom-overlay"></div>
    </body></html>`,
  }))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.api.css
    document.head.append(style)
    window.disposeScene = window.api.initSeasonScene()
  })
  return page
}

const running = (page) => page.evaluate(() => document.getAnimations()
  .filter((a) => a.playState === 'running' && a.effect?.target?.closest(`#${window.api.SEASON_SCENE_ID}`)).length)
const waitRunning = async (page, want) => {
  for (let i = 0; i < 40; i++) {
    if ((await running(page) > 0) === want) return
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  assert.fail(`falling particles should be ${want ? 'running' : 'stopped'}, got ${await running(page)}`)
}

for (const season of ['spring', 'summer', 'autumn', 'winter']) {
  test(`${season} particles stop with the motion switch and come back`, async (t) => {
    const page = await openFixture(t, { attrs: `data-bloom-season-choice="${season}"` })
    await waitRunning(page, true)
    await page.evaluate(() => window.api.applyMotion(false))
    await waitRunning(page, false)
    assert.equal(await page.evaluate(() => document.getElementById(window.api.SEASON_SCENE_ID).hidden), false, 'the still decoration stays')
    await page.evaluate(() => window.api.applyMotion(true))
    await waitRunning(page, true)
  })
}

test('particles stay still when motion is already off at start', async (t) => {
  const page = await openFixture(t, { attrs: 'data-bloom-season-choice="winter" data-bloom-motion="off"' })
  await waitRunning(page, false)
})

test('particles follow the system reduced-motion setting both ways', async (t) => {
  const page = await openFixture(t, { attrs: 'data-bloom-season-choice="winter"', reducedMotion: 'reduce' })
  await waitRunning(page, false)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await waitRunning(page, true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await waitRunning(page, false)
})

test('festival decoration leaves after midnight without a reload', async (t) => {
  const page = await openFixture(t, { attrs: 'data-bloom-season-choice="winter"', at: new Date(2027, 0, 1, 23, 58) })
  const festival = () => page.evaluate(() => document.getElementById(window.api.SEASON_SCENE_ID).dataset.bloomFestival ?? null)
  assert.equal(await festival(), 'new_year')
  await page.clock.runFor(4 * 60_000)
  assert.equal(await festival(), null)
})
