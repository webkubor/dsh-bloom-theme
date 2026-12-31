import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
    contents: `
      import { buildBloomCSS } from './src/tokens.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      import { GLASS_CSS } from './src/css/glass.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { BUTTON_CSS } from './src/css/button.ts';
      import { ADAPTIVE_CSS } from './src/css/adaptive.ts';
      import { SURFACES_CSS } from './src/css/surfaces.ts';
      import { SWITCHER_CSS } from './src/switcher.ts';
      import { injectCSS, applyEdgeGlowEnabled } from './src/dom.ts';
      import { initTypingGlow } from './src/typing.ts';
      import { initHomeStudio, HOME_STUDIO_ID } from './src/home-studio.ts';
      import { teardownBloom } from './src/teardown.ts';
      window.bloom = {
        mountStyles() {
          injectCSS(buildBloomCSS(), 'bloom.css');
          injectCSS(COMPONENT_CSS, 'components.css');
          injectCSS(GLASS_CSS + BACKGROUND_CSS + BUTTON_CSS, 'glass.css');
          injectCSS(ADAPTIVE_CSS + SURFACES_CSS, 'adaptive.css');
          injectCSS(SWITCHER_CSS, 'switcher.css');
          document.body.dataset.bloomVariant = 'mist';
        },
        applyEdgeGlowEnabled,
        initTypingGlow,
        initHomeStudio,
        HOME_STUDIO_ID,
        teardownBloom,
      };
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

const MOCK_HOME_STATS = {
  ok: true,
  now: Date.now(),
  projects: ['bloom'],
  sessions: [{ at: Date.now() - 3600_000, project: 'bloom', blank: false, subagent: false, turns: 2, steps: 4, inTok: 1000, outTok: 500, cacheRead: 200, cacheWrite: 0 }],
  modelBuckets: [{ day: new Date().toISOString().slice(0, 10), model: 'deepseek', provider: 'ds', calls: 2, total: 1700, inTok: 1000, outTok: 500, cacheRead: 200 }],
}

async function setup(t, { dark = false, edgeGlow = false, siblingCount = 2000 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  t.after(() => ctx.close())
  const page = await ctx.newPage()
  await page.route('**/*', (route) => {
    const u = route.request().url()
    if (u.endsWith('/api/bloom/home-stats')) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(MOCK_HOME_STATS) })
    }
    return route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><html><body${dark ? ' data-ds-dark-theme="dark"' : ''}>
        <div class="a_frame">
          <aside class="a_sidebarCol"><div class="a_list" id="sidebar-list"></div></aside>
          <main class="a_centerCol" data-conversation-content data-content-phase="hero">
            <div class="a_scrollBody">
              <div class="a_composerHero">
                <div class="a_composer">
                  <div class="a_card">
                    <div id="editor" contenteditable="true" role="textbox" data-composer-input="true" style="min-height:44px;width:480px"></div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </body></html>`,
    })
  })
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(({ count, glow }) => {
    const list = document.getElementById('sidebar-list')
    const frag = document.createDocumentFragment()
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div')
      el.className = 'a_sessionRow'
      el.textContent = `item-${i}`
      frag.appendChild(el)
    }
    list.appendChild(frag)
    window.bloom.mountStyles()
    window.bloom.applyEdgeGlowEnabled(glow)
    window.disposeTyping = window.bloom.initTypingGlow()
  }, { count: siblingCount, glow: edgeGlow })
  return { ctx, page }
}

for (const cfg of [
  { name: 'light, typing fx off', dark: false, edgeGlow: false },
  { name: 'light, typing fx on', dark: false, edgeGlow: true },
  { name: 'dark, typing fx off', dark: true, edgeGlow: false },
]) {
  test(`composer typing does not invalidate full document (${cfg.name})`, async (t) => {
    const { ctx, page } = await setup(t, cfg)
    const editor = page.locator('#editor')
    await editor.click()
    if (cfg.edgeGlow) {
      await page.keyboard.type('x', { delay: 0 })
      await page.waitForFunction(() => document.body.getAttribute('data-bloom-typing') === 'true')
    }
    await page.waitForTimeout(80)

    const cdp = await ctx.newCDPSession(page)
    const events = []
    cdp.on('Tracing.dataCollected', (d) => { if (d.value) events.push(...d.value) })
    await cdp.send('Tracing.start', {
      traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline'] },
    })

    for (let i = 0; i < 10; i++) {
      await page.keyboard.type('a', { delay: 0 })
      await page.keyboard.press('Enter')
      await page.waitForTimeout(15)
    }
    await page.waitForTimeout(60)

    const done = new Promise((r) => cdp.once('Tracing.tracingComplete', r))
    await cdp.send('Tracing.end')
    await done

    const maxElements = Math.max(0, ...events
      .filter((e) => e.name === 'UpdateLayoutTree' && e.ph === 'X')
      .map((e) => e.args?.elementCount ?? 0))

    assert.ok(maxElements < 300, `expected localized style recalc (<300), got ${maxElements}`)
    await page.evaluate(() => { window.disposeTyping?.(); window.bloom.teardownBloom() })
  })
}

test('Home Studio shifts hero via body attribute and clears it on hide/dispose', async (t) => {
  const { page } = await setup(t, { siblingCount: 10 })
  await page.evaluate(() => { window.disposeHs = window.bloom.initHomeStudio() })
  await page.waitForSelector('#dsh-bloom-home-studio:not([hidden])', { timeout: 5000 })

  const openState = await page.evaluate(() => ({
    attr: document.body.getAttribute('data-bloom-home-studio'),
    transform: getComputedStyle(document.querySelector('.a_composerHero')).transform,
  }))
  assert.equal(openState.attr, 'open')
  assert.notEqual(openState.transform, 'none')

  await page.evaluate(() => {
    document.querySelector('[data-conversation-content]').setAttribute('data-content-phase', 'active')
    document.querySelector('.a_composerHero').className = 'a_composerInline'
  })
  await page.waitForFunction(() => document.body.getAttribute('data-bloom-home-studio') === null)

  await page.evaluate(() => {
    document.querySelector('[data-conversation-content]').setAttribute('data-content-phase', 'hero')
    document.querySelector('.a_composerInline').className = 'a_composerHero'
  })
  await page.waitForFunction(() => document.body.getAttribute('data-bloom-home-studio') === 'open')

  await page.evaluate(() => { window.disposeHs?.(); window.bloom.teardownBloom() })
  assert.equal(await page.evaluate(() => document.body.getAttribute('data-bloom-home-studio')), null)
})
