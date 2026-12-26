/**
 * v0.36.0 本版媒体采集：fixture 路线（零真实会话数据），展示四季玻璃边与十二时辰。
 *
 * 画面内容：左侧输入框，右侧真实的 Bloom 外观面板；依次点春 / 夏 / 秋 / 冬，
 * 时钟依次拨到卯时 / 午时 / 酉时 / 亥时，两处边框与面板标签一起变化，循环。
 *
 * 用法：node scripts/shot-v036-media.mjs
 * 产物：assets/showcase/v0.36.0/bloom-demo-v0.36.0.gif
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.36.0`
const OUT_GIF = `${OUT_DIR}/bloom-demo-v0.36.0.gif`
const TMP = `${ROOT}.bloom-media-video-tmp`
const SCENES = [
  ['spring', 6, '春 · 玻璃边凝着露珠'],
  ['summer', 12, '夏 · 阳光折出一小段彩光'],
  ['autumn', 18, '秋 · 琥珀色的光渗进来'],
  ['winter', 22, '冬 · 四角凝霜'],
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
  /* 画面由静帧淡入淡出拼成，定格的流星只会添乱 */
  .s-met { display: none !important; }
  .copy { position: fixed; left: 64px; top: 210px; z-index: 6; }
  .copy h1 { margin: 0 0 12px; font-size: 34px; font-weight: 700; }
  .copy p { margin: 0; font-size: 18px; opacity: .78; }
  .x_composer { position: fixed; left: 64px; top: 350px; width: 700px; z-index: 6; }
  .x_card { height: 132px; border-radius: 16px; padding: 20px 22px; display: flex; flex-direction: column; justify-content: space-between; font-size: 16px; }
  .x_card span { opacity: .6; }
  header { position: fixed; right: 64px; top: 40px; height: 36px; }
</style></head>
<body data-ds-dark-theme="true">
  <header data-fixture-header></header>
  <div class="copy"><h1>四季入框，时辰上签</h1><p data-line></p></div>
  <div class="x_composer"><div class="x_card"><span>发消息或创建任务</span><span>＋</span></div></div>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(TMP, { recursive: true, force: true })
mkdirSync(TMP, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined, args: ['--no-sandbox'] })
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

const labels = []
for (const [i, [season, hour, line]] of SCENES.entries()) {
  await page.clock.setFixedTime(new Date(2026, 11, 26, hour, 0))
  await page.locator('[data-line]').evaluate((el, text) => { el.textContent = text }, line)
  await page.locator(`.dsh-bloom-menu [data-frost="${season}"]`).click()
  await page.mouse.move(500, 700)
  await page.waitForTimeout(500)
  labels.push(await page.locator('[data-season-pill]').innerText())
  await page.screenshot({ path: `${TMP}/s${i}.png` })
}
await browser.close()
if (errors.length) throw new Error(`page errors: ${errors.join(' | ')}`)

// 每季停 2.2 秒，之间 0.5 秒淡入淡出，最后淡回春天，首尾相接。
const inputs = [0, 1, 2, 3, 0].flatMap((i) => ['-loop', '1', '-t', '2.7', '-i', `${TMP}/s${i}.png`])
const fades = [1, 2, 3, 4].map((i) => `[${i === 1 ? '0:v' : `x${i - 1}`}][${i}:v]xfade=transition=fade:duration=0.5:offset=${(2.2 * i).toFixed(1)}[x${i}]`).join(';')
execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...inputs,
  '-filter_complex', `${fades};[x4]trim=duration=9.4,fps=12,scale=1024:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle`,
  '-loop', '0', OUT_GIF])
rmSync(TMP, { recursive: true, force: true })
console.log(`已存 ${OUT_GIF}（${labels.map((l) => l.replace(/\s+/g, '')).join('、')}）`)
