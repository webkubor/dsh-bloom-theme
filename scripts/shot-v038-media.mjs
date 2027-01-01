/**
 * v0.38.0 本版媒体采集：fixture 路线（零真实会话数据），展示冬天过元旦的叠加效果。
 *
 * 画面内容：夜空烟花背景，输入框上飘雪积雪、挂灯笼，右下角时辰钟；
 * 侧栏边的鞭炮被点燃，从下往上炸完再长回来。
 *
 * 用法：node scripts/shot-v038-media.mjs
 * 产物：assets/showcase/v0.38.0/bloom-demo-v0.38.0.gif
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.38.0`
const OUT_GIF = `${OUT_DIR}/bloom-demo-v0.38.0.gif`
const TMP = `${ROOT}.bloom-media-v038-tmp`
const CHATS = ['整理读书笔记', '周末菜谱', '旅行清单', '给花浇水的提醒', '新年计划']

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
  .left { position: fixed; inset: 0 auto 0 0; width: 232px; z-index: 2; }
  .top { position: fixed; inset: 0 0 auto 232px; z-index: 2; }
  .x_sidebarCol { height: 100%; padding: 24px 14px; }
  .x_sidebarCol b { display: block; padding: 0 10px 20px; font-size: 19px; }
  .x_sidebarCol span { display: block; padding: 9px 10px; border-radius: 8px; font-size: 14px; opacity: .78; }
  .x_sidebarCol span:nth-of-type(1) { background: rgba(255, 255, 255, .07); opacity: 1; }
  .x_header { height: 56px; padding: 10px 24px; display: flex; justify-content: flex-end; }
  .copy { position: fixed; left: 232px; right: 0; top: 300px; text-align: center; font-size: 32px; font-weight: 700; }
  .x_composer { position: fixed; left: 426px; top: 452px; width: 660px; z-index: 2; }
  .x_card { height: 124px; border-radius: 16px; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; font-size: 15px; }
  .x_bar { display: flex; justify-content: space-between; align-items: center; opacity: .7; font-size: 13px; }
  .send { border-radius: 999px; width: 32px; height: 32px; display: grid; place-items: center; background: var(--bloom-accent, #7da8c9); color: #0e161d; }
</style></head>
<body data-ds-dark-theme="true" data-bloom-festival-override="new_year">
  <div class="left"><aside class="x_sidebarCol"><b>我的会话</b>${CHATS.map((name) => `<span>${name}</span>`).join('')}</aside></div>
  <div class="top"><header class="x_header" data-fixture-header></header></div>
  <div class="copy">新年快乐</div>
  <div class="x_composer"><div class="x_card"><div>写下新年的第一个想法…</div><div class="x_bar"><span>Bloom 0.38</span><span class="send">↑</span></div></div></div>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(TMP, { recursive: true, force: true })
mkdirSync(TMP, { recursive: true })

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const errors = []
const frames = []
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark', locale: 'zh-CN' })
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.route('**/*', (route) => route.request().url() === 'https://bloom.test/'
    ? route.fulfill({ contentType: 'text/html', body: html })
    : route.fulfill({ status: 404, body: '' }))
  await page.goto('https://bloom.test/')
  await page.evaluate(() => {
    localStorage.setItem('dsh-bloom-variant', 'mist')
    localStorage.setItem('bloom-appearance-mode', 'dark')
    localStorage.setItem('dsh-bloom-season', 'winter')
    localStorage.setItem('dsh-bloom-variant-ambience-dark', 'fireworks')
  })
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => window.startDemo())
  // 等雪在输入框上积起来
  await page.waitForTimeout(9000)

  const cdp = await page.context().newCDPSession(page)
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const file = `${TMP}/f${String(frames.length).padStart(4, '0')}.jpg`
    writeFileSync(file, Buffer.from(data, 'base64'))
    frames.push({ file, ts: metadata.timestamp })
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
  })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, everyNthFrame: 1 })
  await page.waitForTimeout(1800)
  await page.click('#dsh-bloom-sidebar-festoon')
  await page.waitForTimeout(6000)
  await cdp.send('Page.stopScreencast')
} finally {
  await browser.close()
}
if (errors.length) throw new Error(`page errors: ${errors.join(' | ')}`)
if (frames.length < 60) throw new Error(`录到的帧太少：${frames.length}`)

const list = frames.map(({ file, ts }, i) =>
  `file '${file}'\nduration ${i + 1 < frames.length ? (frames[i + 1].ts - ts).toFixed(4) : 0.1}`).join('\n')
writeFileSync(`${TMP}/frames.txt`, `${list}\n`)
execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'concat', '-safe', '0', '-i', `${TMP}/frames.txt`,
  '-filter_complex', 'fps=12,scale=1024:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle',
  '-loop', '0',
  OUT_GIF,
])
rmSync(TMP, { recursive: true, force: true })
console.log(`已存 ${OUT_GIF}（${frames.length} 帧）`)
