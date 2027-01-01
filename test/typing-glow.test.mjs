import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    contents: `import { initTypingGlow } from './src/typing.ts';
      window.fixture = { initTypingGlow };`,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  }, bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020',
})
const browser = await chromium.launch({ executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined, args: ['--no-sandbox'] })
test.after(() => browser.close())

async function setup(t) {
  const context = await browser.newContext()
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://bloom.test/', route => route.fulfill({
    contentType: 'text/html',
    body: `<html><body><div class="x_composer"><textarea id="ta"></textarea></div></body></html>`,
  }))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => { window.disposeGlow = window.fixture.initTypingGlow() })
  return page
}

test('typing in the composer turns the glow on, idling turns it off', async t => {
  const page = await setup(t)
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
  await page.locator('#ta').fill('hello')
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), 'true')
  await page.waitForTimeout(1100)
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
})

test('glow turns off immediately when the composer loses focus', async t => {
  const page = await setup(t)
  await page.locator('#ta').fill('hi')
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), 'true')
  await page.locator('#ta').blur()
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
})

test('disposing typing glow removes input listeners and clears its state', async t => {
  const page = await setup(t)
  await page.locator('#ta').fill('hi')
  await page.evaluate(() => window.disposeGlow())
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
  await page.locator('#ta').fill('still typing')
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
})

test('the composer halo rests after a while and wakes on input or focus (#158)', async t => {
  const page = await setup(t)
  await page.evaluate(() => window.disposeGlow())
  await page.clock.install()
  await page.evaluate(() => { window.disposeGlow = window.fixture.initTypingGlow() })
  const rest = () => page.locator('body').getAttribute('data-bloom-halo-rest')
  assert.equal(await rest(), null)
  await page.clock.runFor(15100); assert.equal(await rest(), '')
  await page.locator('#ta').focus(); assert.equal(await rest(), null)
  await page.clock.runFor(15100); assert.equal(await rest(), '')
  await page.locator('#ta').fill('hi'); assert.equal(await rest(), null)
  await page.clock.runFor(15100); assert.equal(await rest(), '')
  await page.evaluate(() => window.disposeGlow()); assert.equal(await rest(), null)
})

test('typing outside the composer does not trigger the glow', async t => {
  const page = await setup(t)
  await page.evaluate(() => {
    const el = document.createElement('input')
    document.body.append(el)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  assert.equal(await page.locator('body').getAttribute('data-bloom-typing'), null)
})
