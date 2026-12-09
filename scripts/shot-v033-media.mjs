/**
 * v0.33.0 本版媒体采集：fixture 路线（同 shot-v029），聚焦 Home Studio 热力图悬停交互。
 *
 * 与 shot-v031（真宿主路线）的区别：不起 DSH Web，不装候选 tarball —— 宿主外壳
 * 用静态 fixture 页面仿排，stats 走 /api/bloom/home-stats 拦截喂确定性假数据。
 * v0.33.0 的卖点是热力图悬停（自定义 tooltip + 邻居格高亮），fixture 路线可以
 * 精准控制鼠标轨迹，比真宿主路线画面更稳。
 *
 * 用法：node scripts/shot-v033-media.mjs
 * 产物：
 *   assets/showcase/v0.33.0/bloom-preview-v0.33.0.png   Home Studio 概览 + 悬停中的格子
 *   assets/showcase/v0.33.0/bloom-demo-v0.33.0.mp4     鼠标扫过热力图的实机演示
 *
 * 隐私：画面里的一切（工作区名、模型名、数字）都是本脚本编造的假数据，无真实会话。
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.33.0`
const VIDEO_TMP = `${ROOT}.bloom-media-video-tmp`

const { outputFiles } = await build({
  stdin: {
    contents: `
      import { initHomeStudio } from './src/home-studio.ts';
      import { buildSparkles } from './src/starlight.ts';
      import { buildBloomCSS } from './src/tokens.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      window.initDemo = () => {
        const add = css => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
        add(buildBloomCSS('mist', true)); add(BACKGROUND_CSS + COMPONENT_CSS);
        document.body.appendChild(buildSparkles(document, 7));
        window.disposeHomeStudio = initHomeStudio();
      };`,
    resolveDir: ROOT,
  },
  bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020',
})

/** 确定性假数据：140 天里 55 天活跃，日 token 分四档，让热力图层次分明。 */
function fakeStats() {
  const rand = (() => { let s = 20261209 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } })()
  const dayTs = (offset) => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() - offset * 86400_000 }
  const key = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
  const projects = ['dsh-bloom-theme', 'site-redesign', 'notes-app']
  const sessions = []
  const modelBuckets = []
  const tier = () => { const r = rand(); return r < 0.16 ? 1.5e6 + rand() * 6e5 : r < 0.42 ? 5e5 + rand() * 3e5 : r < 0.72 ? 1.8e5 + rand() * 1.2e5 : 4e4 + rand() * 6e4 }
  for (let offset = 139; offset >= 0; offset--) {
    const weekday = new Date(dayTs(offset)).getDay()
    const active = rand() < (offset < 70 ? 0.62 : 0.24) && !(weekday === 0 && rand() < 0.6)
    if (!active) continue
    const dayTotal = tier()
    const chunks = 1 + Math.floor(rand() * 3)
    for (let c = 0; c < chunks; c++) {
      const share = dayTotal / chunks
      const at = dayTs(offset) + Math.floor(9 + rand() * 11) * 3600_000
      sessions.push({
        at,
        project: projects[Math.floor(rand() * projects.length)],
        blank: false,
        subagent: rand() < 0.08,
        turns: 4 + Math.floor(rand() * 20),
        steps: 18 + Math.floor(rand() * 80),
        inTok: Math.round(share * (0.02 + rand() * 0.02)),
        outTok: Math.round(share * 0.01),
        cacheRead: Math.round(share * 0.95),
        cacheWrite: 0,
      })
    }
    const mk = rand() < 0.5 ? 'deepseek-v4.1-flash' : rand() < 0.6 ? 'glm-5.3' : 'gemini-4-carbon'
    modelBuckets.push({
      day: key(dayTs(offset)),
      model: mk,
      provider: mk.startsWith('deepseek') ? 'deepseek' : mk.startsWith('glm') ? 'zhipu' : 'google',
      calls: 6 + Math.floor(rand() * 40),
      total: Math.round(dayTotal),
      inTok: Math.round(dayTotal * 0.03),
      outTok: Math.round(dayTotal * 0.01),
      cacheRead: Math.round(dayTotal * 0.95),
      cacheWrite: 0,
    })
  }
  // 少量空白会话，让「有效 N · 空白 M」有内容
  for (let i = 0; i < 9; i++) {
    sessions.push({ at: dayTs(Math.floor(rand() * 120)) + 3600_000 * 20, project: projects[Math.floor(rand() * 3)], blank: true, subagent: false, turns: 0, steps: 0, inTok: 0, outTok: 0, cacheRead: 0, cacheWrite: 0 })
  }
  return { ok: true, now: Date.now(), projects, sessions, modelBuckets }
}

const STATS = fakeStats()

// 仿 v0.32.0 showcase 的观感：深色 + galaxy 流星 + 左侧栏 + hero 欢迎卡。
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box}
  body{margin:0;height:100vh;overflow:hidden;font-family:-apple-system,"Segoe UI","PingFang SC",sans-serif;
    color:#ededed;background:#0d1117;--bloom-accent:oklch(0.72 0.12 250);--bloom-motion-1:oklch(0.72 0.12 250);
    --bloom-motion-2:oklch(0.75 0.12 195);--bloom-motion-3:oklch(0.78 0.10 215)}
  aside{position:fixed;left:0;top:0;bottom:0;width:248px;padding:16px 12px;display:flex;flex-direction:column;gap:4px;
    background:rgba(13,17,23,.55);border-right:1px solid rgba(255,255,255,.06);z-index:5}
  .brand{font-weight:700;font-size:15px;padding:6px 10px 14px;letter-spacing:.4px}
  .row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;color:#9aa4b2;font-size:13px}
  .new{background:rgba(255,255,255,.07);color:#e8edf3;margin-bottom:10px;justify-content:center;font-weight:600}
  .grp{font-size:11px;color:#5c6672;padding:14px 10px 6px;letter-spacing:.5px}
  .row .dot{width:8px;height:8px;border-radius:50%;background:#5c6672}
  main{position:absolute;left:248px;right:0;top:0;bottom:0}
  .hero{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:84px}
  .hero h1{font-size:26px;margin:0 0 18px;font-weight:700}
  .hero .sub{color:#9aa4b2;font-size:13px;margin:-10px 0 26px}
  .x_composer{width:720px}
  .x_card{border-radius:16px;background:rgba(22,27,34,.86);border:1px solid rgba(255,255,255,.08);
    box-shadow:0 18px 48px rgba(0,0,0,.42);padding:14px 16px}
  .x_card textarea{width:100%;height:52px;background:transparent;border:0;outline:0;resize:none;
    color:#e8edf3;font:14px/1.5 inherit}
  .x_card .bar{display:flex;justify-content:space-between;align-items:center;margin-top:10px}
  .x_card .bar .left{display:flex;gap:8px}
  .pill{border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:4px 10px;font-size:12px;color:#9aa4b2}
  .send{width:34px;height:34px;border-radius:10px;border:0;cursor:pointer;
    background:linear-gradient(135deg,oklch(0.62 0.15 250),oklch(0.55 0.14 210));color:#fff;font-size:15px}
</style></head>
<body data-bloom-variant="mist" data-ds-dark-theme data-bloom-ambience-dark="galaxy">
  <aside>
    <div class="brand">DeepSeek HARNESS</div>
    <div class="row new">＋ 新建会话</div>
    <div class="row">插件</div><div class="row">自动化任务</div><div class="row">更多</div>
    <div class="grp">工作区</div>
    <div class="row"><span class="dot"></span>dsh-bloom-theme</div>
    <div class="row"><span class="dot"></span>site-redesign</div>
    <div class="row"><span class="dot"></span>notes-app</div>
  </aside>
  <main data-conversation-content data-content-phase="hero">
    <div class="hero">
      <h1>🚀 驶向未知</h1>
      <div class="sub">选一个工作区开始，或直接聊聊今天要做的事</div>
      <div class="x_composer"><div class="x_card">
        <textarea placeholder="畅所欲言…"></textarea>
        <div class="bar"><div class="left"><span class="pill">📁 dsh-bloom-theme</span><span class="pill">⚙ 标准模式</span></div>
        <button class="send" type="button">↑</button></div>
      </div></div>
    </div>
  </main>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(VIDEO_TMP, { recursive: true, force: true })

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: VIDEO_TMP, size: { width: 1440, height: 900 } },
})
const page = await context.newPage()

const pageErrors = []
page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 200)))

await page.route('https://bloom.test/**', (route) => {
  const url = route.request().url()
  if (url.endsWith('/api/bloom/home-stats')) {
    return route.fulfill({ contentType: 'application/json', body: JSON.stringify(STATS) })
  }
  if (url === 'https://bloom.test/') {
    return route.fulfill({ contentType: 'text/html', body: html })
  }
  return route.fulfill({ status: 404, body: '' })
})

await page.goto('https://bloom.test/', { waitUntil: 'domcontentloaded' })
await page.addScriptTag({ content: outputFiles[0].text })
await page.evaluate(() => window.initDemo())
await page.waitForSelector('#dsh-bloom-home-studio .dsh-bloom-hs-cell', { timeout: 20000 })

// 等入场波浪动画放完（最长延迟 ~0.9s）再开始拍
await page.waitForTimeout(2200)

const heatWrap = page.locator('.dsh-bloom-hs-heat-wrap')
const wrapBox = await heatWrap.boundingBox()
if (!wrapBox) throw new Error('heatmap wrap not visible')

// —— 展示图：悬停在一颗高活格上，tooltip + 邻居高亮同框 ——
const hotCell = page.locator('.dsh-bloom-hs-cell[data-lv="4"]').nth(2)
const hotBox = await hotCell.boundingBox()
if (!hotBox) throw new Error('no lv=4 cell to hover')
await page.mouse.move(hotBox.x + hotBox.width / 2, hotBox.y + hotBox.height / 2, { steps: 8 })
await page.waitForTimeout(700)
await page.screenshot({ path: `${OUT_DIR}/bloom-preview-v0.33.0.png` })
console.log(`已存 ${OUT_DIR}/bloom-preview-v0.33.0.png`)

// —— 演示视频：沿热力图中间一行从左扫到右，tooltip 跟随，收在另一颗高活格上 ——
const rowY = wrapBox.y + wrapBox.height / 2
const startX = wrapBox.x + 8
const endX = wrapBox.x + wrapBox.width - 8
const sweepMs = 5200
const steps = 46
await page.mouse.move(startX, rowY, { steps: 4 })
await page.waitForTimeout(600)
for (let i = 1; i <= steps; i++) {
  const x = startX + ((endX - startX) * i) / steps
  await page.mouse.move(x, rowY + Math.sin(i / 5) * 6, { steps: 1 })
  await page.waitForTimeout(sweepMs / steps)
}
// 收尾停回高活格，让 tooltip 带着真实 token 数定格
await page.mouse.move(hotBox.x + hotBox.width / 2, hotBox.y + hotBox.height / 2, { steps: 12 })
await page.waitForTimeout(1400)

if (pageErrors.length) throw new Error(`host page errors: ${pageErrors.join(' | ')}`)

await context.close()
await browser.close()

// Playwright 录 webm → h264 mp4（门禁要可播放的 mp4，参数沿用 shot-v031）
const raw = readdirSync(VIDEO_TMP).find((f) => f.endsWith('.webm'))
if (!raw) throw new Error(`no video produced in ${VIDEO_TMP}`)
const mp4 = `${OUT_DIR}/bloom-demo-v0.33.0.mp4`
execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', `${VIDEO_TMP}/${raw}`,
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '23',
  '-r', '12',
  mp4,
])
rmSync(VIDEO_TMP, { recursive: true, force: true })
console.log(`已存 ${mp4}`)
