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
      import { applyMotion } from './src/dom.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      import { teardownBloom } from './src/teardown.ts';
      window.fx = {
        initTypingGlow,
        initAmbientRipple,
        applyMotion,
        teardownBloom,
        TYPING_SPARKS_ID,
        RIPPLES_ID,
        css: BACKGROUND_CSS + '\\n' + COMPONENT_CSS,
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

async function setupPage(t, options = {}) {
  const context = await browser.newContext(options)
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://bloom.test/', route => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html>
      <html>
        <body data-bloom-variant="mist" data-ds-dark-theme style="margin:0;height:100vh;width:100vw;">
          <header class="h_header" style="height:40px;"><button id="hdr-btn">Hdr</button></header>
          <aside class="s_sidebarCol" style="position:fixed;left:0;top:40px;width:200px;height:300px;"></aside>
          <main id="bg-area" style="margin-left:200px;height:calc(100vh - 40px);position:relative;">
            <div class="m_bubble" style="width:240px;height:48px;margin:20px;"><p id="msg-p">Hello message</p></div>
            <div class="x_composer" style="position:fixed;left:260px;bottom:32px;width:520px;">
              <div class="x_card" style="padding:12px;">
                <textarea id="ta" style="width:480px;height:48px;font-size:14px;padding:8px 12px;"></textarea>
                <div id="ce" contenteditable="true" style="width:480px;height:28px;font-size:14px;"></div>
                <button id="send-btn" type="button">Send</button>
              </div>
            </div>
            <div class="dsh-bloom-switcher" style="position:fixed;right:20px;top:12px;width:40px;height:24px;"></div>
          </main>
        </body>
      </html>`,
  }))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.fx.css
    document.head.appendChild(style)
    window.disposeTyping = window.fx.initTypingGlow()
    window.disposeRipple = window.fx.initAmbientRipple()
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
    const sparks = Array.from(layer?.querySelectorAll('.dsh-bloom-typing-spark') ?? [])
    const stars = sparks.filter(el => el.classList.contains('is-star'))
    const tops = sparks.map(el => parseFloat(el.style.top))
    const lefts = sparks.map(el => parseFloat(el.style.left))
    return {
      sparkCount: sparks.length,
      starCount: stars.length,
      horizonActive: horizon?.dataset.active,
      horizonTop: horizon ? parseFloat(horizon.style.top) : null,
      cardTop: cardRect.top,
      allNearTopEdge: tops.every(y => Math.abs(y - cardRect.top) <= 6),
      allWithinCardWidth: lefts.every(x => x >= cardRect.left && x <= cardRect.right),
    }
  })

  assert.ok(snapshot.sparkCount >= 8, `expected high-density sparks, got ${snapshot.sparkCount}`)
  assert.ok(snapshot.starCount >= 2, `expected 4-point star sparks, got ${snapshot.starCount}`)
  assert.equal(snapshot.horizonActive, 'true')
  assert.ok(Math.abs(snapshot.horizonTop - snapshot.cardTop) <= 2)
  assert.ok(snapshot.allNearTopEdge, 'sparks must originate at the top edge of composer')
  assert.ok(snapshot.allWithinCardWidth, 'sparks must stay horizontally bounded to the composer card')

  await page.waitForTimeout(1550)
  const after = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.TYPING_SPARKS_ID)
    return {
      remainingSparks: layer?.querySelectorAll('.dsh-bloom-typing-spark').length ?? 0,
      horizonActive: layer?.querySelector('.dsh-bloom-typing-horizon')?.dataset.active ?? null,
    }
  })
  assert.equal(after.remainingSparks, 0)
  assert.equal(after.horizonActive, null)
})

test('contenteditable composer typing emits sparks and shifts emission center as text grows', async t => {
  const page = await setupPage(t)
  await page.locator('#ce').focus()
  await page.keyboard.type('a')
  await page.waitForTimeout(60)
  const firstAvgX = await page.evaluate(() => {
    const sparks = Array.from(document.querySelectorAll('.dsh-bloom-typing-spark'))
    return sparks.reduce((sum, el) => sum + parseFloat(el.style.left), 0) / sparks.length
  })

  await page.waitForTimeout(1500)
  await page.keyboard.type('bcdefghijklmnopqrstuvwxyz1234567890')
  await page.waitForTimeout(60)
  const secondAvgX = await page.evaluate(() => {
    const sparks = Array.from(document.querySelectorAll('.dsh-bloom-typing-spark'))
    return {
      count: sparks.length,
      avgX: sparks.reduce((sum, el) => sum + parseFloat(el.style.left), 0) / sparks.length,
    }
  })
  assert.ok(secondAvgX.count > 0)
  assert.ok(secondAvgX.avgX > firstAvgX, `expected emission center to advance (${firstAvgX} -> ${secondAvgX.avgX})`)
})

test('clicking ambient background creates z-index -1 ripples; foreground clicks produce zero ripples', async t => {
  const page = await setupPage(t)
  await page.mouse.click(500, 260)
  await page.waitForTimeout(40)

  const bgRipple = await page.evaluate(() => {
    const layer = document.getElementById(window.fx.RIPPLES_ID)
    const ripple = layer?.querySelector('.dsh-bloom-ripple')
    return {
      count: layer?.querySelectorAll('.dsh-bloom-ripple').length ?? 0,
      zIndex: layer ? getComputedStyle(layer).zIndex : null,
      left: ripple ? parseFloat(ripple.style.left) : null,
      top: ripple ? parseFloat(ripple.style.top) : null,
    }
  })
  assert.equal(bgRipple.count, 1)
  assert.equal(bgRipple.zIndex, '-1')
  assert.ok(Math.abs(bgRipple.left - 500) <= 2)
  assert.ok(Math.abs(bgRipple.top - 260) <= 2)

  await page.waitForTimeout(1200)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-ripple').length), 0)

  // Foreground elements must not emit ripples
  for (const sel of ['#ta', '#send-btn', '#msg-p', '.m_bubble', '.s_sidebarCol', '#hdr-btn', '.dsh-bloom-switcher']) {
    await page.locator(sel).click({ force: true })
  }
  await page.waitForTimeout(40)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-ripple').length), 0)
})

test('motion off and prefers-reduced-motion suppress sparks and ripples completely', async t => {
  const page = await setupPage(t)
  await page.evaluate(() => window.fx.applyMotion(false))
  await page.locator('#ta').focus()
  await page.keyboard.type('quiet')
  await page.mouse.click(500, 260)
  await page.waitForTimeout(80)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-typing-spark, .dsh-bloom-ripple').length), 0)

  await page.evaluate(() => window.fx.applyMotion(true))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('#ta').focus()
  await page.keyboard.type('reduced')
  await page.mouse.click(500, 260)
  await page.waitForTimeout(80)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.dsh-bloom-typing-spark, .dsh-bloom-ripple').length), 0)
})

test('disposal cleans up listeners and idle state runs zero requestAnimationFrame loops', async t => {
  const page = await setupPage(t)
  const idleRafs = await page.evaluate(async () => {
    let calls = 0
    const orig = window.requestAnimationFrame
    window.requestAnimationFrame = (cb) => { calls++; return orig(cb) }
    await new Promise(r => setTimeout(r, 300))
    window.requestAnimationFrame = orig
    return calls
  })
  assert.equal(idleRafs, 0, 'no permanent rAF loop while idle')

  await page.evaluate(() => {
    window.disposeTyping()
    window.disposeRipple()
    window.fx.teardownBloom()
  })
  await page.locator('#ta').focus()
  await page.keyboard.type('after-dispose')
  await page.mouse.click(500, 260)
  await page.waitForTimeout(80)
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.TYPING_SPARKS_ID)), null)
  assert.equal(await page.evaluate(() => document.getElementById(window.fx.RIPPLES_ID)), null)
})
