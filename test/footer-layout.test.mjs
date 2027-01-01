import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({ stdin: {
  contents: `import { SWITCHER_CSS } from './src/css/switcher.ts';
    import { buildBloomCSS } from './src/tokens.ts';
    import { COMPONENT_CSS } from './src/css/component.ts';
    import { ADAPTIVE_CSS } from './src/css/adaptive.ts';
    import { buildSwitcherEl } from './src/switcher.ts';
    import { bindLocale, DICTS, LOCALE_NS } from './src/lang.ts';
    import { makeLocale } from './test/fixtures/locale.mjs';
    window.mountSwitcher = lang => {
      const locale = makeLocale(lang); locale.register(LOCALE_NS, DICTS); bindLocale(locale);
      const style = document.createElement('style'); style.textContent = [buildBloomCSS(), COMPONENT_CSS, ADAPTIVE_CSS, SWITCHER_CSS].join(''); document.body.dataset.bloomVariant = 'mist'; document.head.append(style);
      document.body.append(buildSwitcherEl('mist'));
    }`,
  resolveDir: fileURLToPath(new URL('..', import.meta.url)),
}, bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020' })

const browser = await chromium.launch({ executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined, args: ['--no-sandbox'] })
test.after(() => browser.close())

const inside = (inner, outer) => inner.left >= outer.left && inner.right <= outer.right && inner.top >= outer.top && inner.bottom <= outer.bottom

for (const dark of [false, true]) for (const lang of ['zh', 'en']) for (const width of [360, 800]) {
  const name = `${dark ? 'dark' : 'light'}-${lang}-${width}`
  test(`footer links and tools stay in order: ${name}`, async t => {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    t.after(() => context.close())
    const page = await context.newPage()
    await page.route('**/*', route => route.fulfill({ contentType: 'text/html', body: `<body ${dark ? 'data-ds-dark-theme' : ''}></body>` }))
    await page.goto('https://bloom.test/')
    await page.addScriptTag({ content: outputFiles[0].text })
    await page.evaluate(l => window.mountSwitcher(l), lang)
    await page.click('.dsh-bloom-trigger')
    const shot = async state => {
      if (process.env.BLOOM_SHOT_DIR) await page.locator('.dsh-bloom-menu').screenshot({ path: `${process.env.BLOOM_SHOT_DIR}/footer-${name}-${state}.png` })
    }
    await shot('closed')

    const geometry = await page.evaluate(() => {
      const rect = el => { const { left, right, top, bottom } = el.getBoundingClientRect(); return { left, right, top, bottom } }
      return {
        menu: rect(document.querySelector('.dsh-bloom-menu')), foot: rect(document.querySelector('.dsh-bloom-foot')),
        items: [...document.querySelectorAll('.dsh-bloom-more, .dsh-bloom-foot__link')].map(el => ({ ...rect(el), text: el.textContent.trim(), overflow: el.scrollWidth > el.clientWidth + 1 })),
      }
    })
    const detail = JSON.stringify(geometry)
    assert.deepEqual(geometry.items.slice(1).map(i => i.text), lang === 'en' ? ['Feedback', 'Star'] : ['反馈', '点个星'])
    assert.ok(inside(geometry.foot, geometry.menu), detail)
    for (const [i, item] of geometry.items.entries()) {
      assert.ok(inside(item, geometry.foot) && !item.overflow, detail)
      if (!i) continue
      const previous = geometry.items[i - 1]
      assert.ok(item.left >= previous.right, `footer items overlap or wrap: ${detail}`)
      assert.ok(Math.abs((item.top + item.bottom) - (previous.top + previous.bottom)) <= 2, `footer items share one line: ${detail}`)
    }

    await page.focus('.dsh-bloom-more')
    for (const cls of ['dsh-bloom-feedback', 'dsh-bloom-star']) {
      await page.keyboard.press('Tab')
      const focus = await page.evaluate(() => ({ cls: document.activeElement.className, outline: getComputedStyle(document.activeElement).outlineWidth }))
      assert.ok(focus.cls.includes(cls), focus.cls)
      assert.notEqual(focus.outline, '0px')
    }

    await page.click('.dsh-bloom-more')
    await page.locator('.dsh-bloom-tools').scrollIntoViewIfNeeded()
    const tools = await page.evaluate(() => {
      const box = document.querySelector('.dsh-bloom-tools').getBoundingClientRect()
      const cells = [...document.querySelectorAll('.dsh-bloom-tool')].map(el => el.getBoundingClientRect())
      return { gapLeft: cells[0].left - box.left, gapRight: box.right - cells.at(-1).right, sameRow: cells.every(c => c.top === cells[0].top) }
    })
    await shot('open')
    assert.ok(tools.sameRow && Math.abs(tools.gapLeft) <= 1 && Math.abs(tools.gapRight) <= 1, `tools fill their row: ${JSON.stringify(tools)}`)
  })
}
