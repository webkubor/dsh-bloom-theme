/**
 * v0.37.0 本版媒体采集：fixture 路线（零真实会话数据），展示打字四季粒子与发送抖落。
 *
 * 画面内容：深色雾蓝背景下，输入框随春 / 夏 / 秋 / 冬四套季节配色逐字弹出粒子，
 * 并在发送信号到达时沿上沿抖落一排星辉，循环展示。
 *
 * 用法：node scripts/shot-v037-media.mjs
 * 产物：assets/showcase/v0.37.0/bloom-demo-v0.37.0.gif
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.37.0`
const OUT_GIF = `${OUT_DIR}/bloom-demo-v0.37.0.gif`
const TMP = `${ROOT}.bloom-media-v037-tmp`
const SCENES = [
  ['spring', '春 · 绿意星辉随键而起', '春风起时，粒子跟上每一笔输入'],
  ['summer', '夏 · 金蓝微光沿顶沿流转', '夏夜输入，光斑轻落不裁切'],
  ['autumn', '秋 · 琥珀星尘随发送抖落', '确认发送时，整条上沿轻抖收尾'],
  ['winter', '冬 · 冷白细雪轻浮输入框上沿', '冬霜入框，停手即息'],
]

const { outputFiles } = await build({
  stdin: {
    contents: `
      import './test/slot-fixture.mjs';
      import './src/client.ts';
      import { makeLocale } from './test/fixtures/locale.mjs';
      window.startDemo = () => {
        const services = { locale: makeLocale('zh'), slots: window.fixtureSlots };
        const ctx = { ...services, effect: fn => fn(), on: () => () => {}, off: () => () => {}, emit() {}, inject: (names, cb) => names.every(n => services[n]) ? cb(ctx) : undefined };
        window.__ModuleLoader__._module.apply(ctx);
      };
    `,
    resolveDir: ROOT,
  },
  bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020',
})

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; }
  body { margin: 0; height: 100vh; overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; color: #e6eef0; }
  .s-met { display: none !important; }
  .copy { position: fixed; left: 88px; top: 196px; z-index: 6; }
  .copy h1 { margin: 0 0 12px; font-size: 34px; font-weight: 700; }
  .copy p { margin: 0; font-size: 18px; opacity: .78; }
  .x_composer { position: fixed; left: 88px; top: 360px; width: 720px; z-index: 6; }
  .x_card { min-height: 132px; border-radius: 16px; padding: 20px 22px; display: flex; flex-direction: column; justify-content: space-between; font-size: 16px; }
  .x_input { outline: none; min-height: 44px; line-height: 1.6; color: #eef4f7; }
  .x_bar { display: flex; justify-content: space-between; align-items: center; opacity: .72; font-size: 14px; }
  .uV2eYG_primary { border: 0; border-radius: 999px; width: 32px; height: 32px; background: var(--bloom-accent, #7da8c9); color: #0e161d; font-weight: 700; }
  header { position: fixed; right: 64px; top: 40px; height: 36px; }
</style></head>
<body data-ds-dark-theme="true">
  <header data-fixture-header></header>
  <div class="copy"><h1>四季星辉，落字成光</h1><p data-line></p></div>
  <div class="x_composer">
    <div class="x_card">
      <div id="ed" class="x_input" data-composer-input="true" data-phase="plain" contenteditable="true" role="textbox" aria-multiline="true"></div>
      <div class="x_bar"><span>Bloom 0.37 · 局部脏区清绘 · 真实发送抖落</span><button id="send" class="uV2eYG_primary" type="button">↑</button></div>
    </div>
  </div>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(TMP, { recursive: true, force: true })
mkdirSync(TMP, { recursive: true })

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--no-sandbox'],
})
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark', locale: 'zh-CN' })
const page = await context.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
await page.route('**/*', (route) => route.request().url() === 'https://bloom.test/'
  ? route.fulfill({ contentType: 'text/html', body: html })
  : route.fulfill({ status: 404, body: '' }))
await page.goto('https://bloom.test/')
await page.evaluate(() => {
  localStorage.setItem('dsh-bloom-variant', 'mist')
  localStorage.setItem('bloom-appearance-mode', 'dark')
})
await page.addScriptTag({ content: outputFiles[0].text })
await page.evaluate(() => window.startDemo())
await page.locator('.dsh-bloom-trigger').click()
await page.waitForTimeout(250)

let frameIdx = 0
for (const [season, subtitle, sample] of SCENES) {
  await page.locator(`.dsh-bloom-menu [data-frost="${season}"]`).click()
  await page.locator('[data-line]').evaluate((el, text) => { el.textContent = text }, subtitle)
  await page.evaluate(() => {
    const ed = document.getElementById('ed')
    ed.textContent = ''
    ed.focus()
  })
  await page.waitForTimeout(120)

  // 逐段输入并采集动态粒子帧，最后触发真实 sending 抖落
  const chunks = [sample.slice(0, 5), sample.slice(5, 10), sample.slice(10)]
  for (const chunk of chunks) {
    await page.evaluate((text) => {
      const ed = document.getElementById('ed')
      ed.textContent += text
      ed.dispatchEvent(new InputEvent('input', { bubbles: true, data: text, inputType: 'insertText' }))
    }, chunk)
    for (let k = 0; k < 4; k++) {
      await page.waitForTimeout(80)
      await page.screenshot({ path: `${TMP}/f${String(frameIdx++).padStart(3, '0')}.png` })
    }
  }

  await page.evaluate(() => {
    const ed = document.getElementById('ed')
    const btn = document.getElementById('send')
    ed.setAttribute('contenteditable', 'false')
    ed.setAttribute('data-phase', 'sending')
    btn.setAttribute('data-sending', '')
  })
  for (let k = 0; k < 6; k++) {
    await page.waitForTimeout(85)
    await page.screenshot({ path: `${TMP}/f${String(frameIdx++).padStart(3, '0')}.png` })
  }
  await page.evaluate(() => {
    const ed = document.getElementById('ed')
    const btn = document.getElementById('send')
    ed.setAttribute('data-phase', 'plain')
    ed.setAttribute('contenteditable', 'true')
    btn.removeAttribute('data-sending')
  })
}

await browser.close()
if (errors.length) throw new Error(`page errors: ${errors.join(' | ')}`)

execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-framerate', '10',
  '-i', `${TMP}/f%03d.png`,
  '-filter_complex', 'scale=1024:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle',
  '-loop', '0',
  OUT_GIF,
])
rmSync(TMP, { recursive: true, force: true })
console.log(`已存 ${OUT_GIF}（${frameIdx} 帧）`)
