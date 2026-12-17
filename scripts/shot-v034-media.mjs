/**
 * v0.34.0 本版媒体采集：fixture 路线（零真实会话数据），聚焦深浅切换「抛物线液态玻璃波脊」动效。
 *
 * 画面内容：
 *   - 浅色雾蓝（云母质感 + Home Studio 热力图 + 顶栏 Bloom 切换器）
 *   - 点击切深色：触发真实 `setMode('dark', origin)` 抛物线 WebGL 液态玻璃波脊从右上角扫过全屏
 *   - 深色雾蓝（漫天星辰 + 液态玻璃）
 *   - 点击切浅色：天青蓝晶抛物线液态玻璃波脊回扫，丝滑循环
 *
 * 用法：node scripts/shot-v034-media.mjs
 * 产物：assets/showcase/v0.34.0/bloom-demo-v0.34.0.gif（1080×675 循环动图）
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.34.0`
const OUT_GIF = `${OUT_DIR}/bloom-demo-v0.34.0.gif`
const VIDEO_TMP = `${ROOT}.bloom-media-video-tmp`
const DEBUG_SHOTS = process.env.BLOOM_DEBUG_SHOTS === '1'

const { outputFiles } = await build({
  stdin: {
    contents: `
      import './test/slot-fixture.mjs';
      import { makeLocale } from './test/fixtures/locale.mjs';
      import { initHomeStudio } from './src/home-studio.ts';
      import { buildSwitcherEl } from './src/switcher.ts';
      import { buildSparkles } from './src/starlight.ts';
      import { buildBloomCSS } from './src/tokens.ts';
      import { setMode } from './src/appearance.ts';
      import { ADAPTIVE_CSS } from './src/css/adaptive.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      import { BUTTON_CSS } from './src/css/button.ts';
      import { COMPONENT_CSS } from './src/css/component.ts';
      import { GLASS_CSS } from './src/css/glass.ts';
      import { SURFACES_CSS } from './src/css/surfaces.ts';
      import { SWITCHER_CSS } from './src/css/switcher.ts';
      import { bindLocale, DICTS, LOCALE_NS } from './src/lang.ts';
      window.initDemo = () => {
        const add = css => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
        add(buildBloomCSS());
        add(ADAPTIVE_CSS + BACKGROUND_CSS + COMPONENT_CSS + GLASS_CSS + BUTTON_CSS + SURFACES_CSS + SWITCHER_CSS);
        const loc = makeLocale('zh');
        loc.register(LOCALE_NS, DICTS);
        bindLocale(loc);
        document.body.appendChild(buildSparkles(document, 8));
        document.querySelector('[data-anchor]').appendChild(buildSwitcherEl('mist'));
        window.disposeHomeStudio = initHomeStudio();
        window.triggerSweep = (mode) => {
          const btn = document.querySelector('.dsh-bloom-trigger');
          const r = btn?.getBoundingClientRect();
          const origin = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: 1380, y: 28 };
          setMode(mode, origin);
        };
      };
    `,
    resolveDir: ROOT,
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
})

function fakeStats() {
  const rand = (() => { let s = 20261218 >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } })()
  const dayTs = (offset) => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() - offset * 86400_000 }
  const key = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
  const projects = ['dsh-bloom-theme', 'site-redesign', 'notes-app']
  const sessions = []
  const modelBuckets = []
  const tier = () => { const r = rand(); return r < 0.16 ? 1.5e6 + rand() * 6e5 : r < 0.42 ? 5e5 + rand() * 3e5 : r < 0.72 ? 1.8e5 + rand() * 1.2e5 : 4e4 + rand() * 6e4 }
  for (let offset = 139; offset >= 0; offset--) {
    const weekday = new Date(dayTs(offset)).getDay()
    const active = rand() < (offset < 70 ? 0.62 : 0.26) && !(weekday === 0 && rand() < 0.55)
    if (!active) continue
    const dayTotal = tier()
    const chunks = 1 + Math.floor(rand() * 3)
    for (let c = 0; c < chunks; c++) {
      const share = dayTotal / chunks
      const at = dayTs(offset) + Math.floor(9 + rand() * 11) * 3600_000
      sessions.push({
        at, project: projects[Math.floor(rand() * projects.length)], blank: false, subagent: rand() < 0.08,
        turns: 4 + Math.floor(rand() * 18), steps: 16 + Math.floor(rand() * 70),
        inTok: Math.round(share * 0.03), outTok: Math.round(share * 0.01), cacheRead: Math.round(share * 0.95), cacheWrite: 0,
      })
    }
    const mk = rand() < 0.5 ? 'deepseek-v4.1-flash' : rand() < 0.6 ? 'glm-5.3' : 'gemini-4-carbon'
    modelBuckets.push({
      day: key(dayTs(offset)), model: mk, provider: mk.startsWith('deepseek') ? 'deepseek' : mk.startsWith('glm') ? 'zhipu' : 'google',
      calls: 6 + Math.floor(rand() * 36), total: Math.round(dayTotal),
      inTok: Math.round(dayTotal * 0.03), outTok: Math.round(dayTotal * 0.01), cacheRead: Math.round(dayTotal * 0.95), cacheWrite: 0,
    })
  }
  for (let i = 0; i < 8; i++) {
    sessions.push({ at: dayTs(Math.floor(rand() * 120)) + 3600_000 * 20, project: projects[Math.floor(rand() * 3)], blank: true, subagent: false, turns: 0, steps: 0, inTok: 0, outTok: 0, cacheRead: 0, cacheWrite: 0 })
  }
  return { ok: true, now: Date.now(), projects, sessions, modelBuckets }
}

const STATS = fakeStats()

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    height: 100vh;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    color: var(--dsw-alias-label-primary, #1f2a2c);
    background: var(--dsw-alias-bg-base, #f3f6f6);
  }
  aside {
    position: fixed; left: 0; top: 0; bottom: 0; width: 248px;
    padding: 16px 12px; display: flex; flex-direction: column; gap: 4px;
    background: var(--dsw-specific-sidebar-fill, rgba(240, 245, 245, .72));
    border-right: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, .08));
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    z-index: 5;
  }
  .brand { font-weight: 700; font-size: 15px; padding: 6px 10px 14px; letter-spacing: .3px; color: var(--dsw-alias-label-primary); }
  .row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 9px; color: var(--dsw-alias-label-secondary); font-size: 13px; }
  .new { background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, .05)); color: var(--dsw-alias-label-primary); margin-bottom: 10px; justify-content: center; font-weight: 600; }
  .grp { font-size: 11px; color: var(--dsw-alias-label-tertiary); padding: 14px 10px 6px; letter-spacing: .5px; }
  .row .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--bloom-accent, #5e8c87); opacity: .75; }
  header.topbar {
    position: fixed; left: 248px; right: 0; top: 0; height: 52px;
    padding: 0 22px; display: flex; align-items: center; justify-content: space-between;
    z-index: 6;
  }
  .mode-chip {
    font-size: 12px; font-weight: 600; padding: 4px 11px; border-radius: 999px;
    color: var(--bloom-accent);
    background: color-mix(in oklch, var(--bloom-accent) 12%, transparent);
    border: 1px solid color-mix(in oklch, var(--bloom-accent) 28%, transparent);
  }
  main { position: absolute; left: 248px; right: 0; top: 0; bottom: 0; }
  .hero { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 76px; }
  .hero h1 { font-size: 26px; margin: 0 0 18px; font-weight: 700; color: var(--dsw-alias-label-primary); }
  .hero .sub { color: var(--dsw-alias-label-secondary); font-size: 13px; margin: -10px 0 24px; }
  .x_composer { width: 720px; }
  .x_card {
    border-radius: 16px;
    background: var(--dsw-alias-bg-layer-1, rgba(255, 255, 255, .82));
    border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, .09));
    box-shadow: var(--bloom-shadow-md, 0 14px 36px rgba(0, 0, 0, .12));
    backdrop-filter: blur(18px) saturate(150%);
    -webkit-backdrop-filter: blur(18px) saturate(150%);
    padding: 14px 16px;
  }
  .x_card textarea { width: 100%; height: 48px; background: transparent; border: 0; outline: 0; resize: none; color: var(--dsw-alias-label-primary); font: 14px/1.5 inherit; }
  .x_card .bar { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
  .x_card .bar .left { display: flex; gap: 8px; }
  .pill { border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; padding: 4px 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
  .send {
    width: 34px; height: 34px; border-radius: 10px; border: 0; cursor: pointer;
    background: var(--bloom-accent, #5e8c87);
    color: var(--dsw-alias-label-primary-foreground, #fff);
    font-weight: 700; font-size: 15px;
  }
</style></head>
<body data-bloom-variant="mist" data-bloom-glass="liquid" data-bloom-ambience-dark="galaxy" data-bloom-ambience-light="wash">
  <aside>
    <div class="brand">DeepSeek HARNESS</div>
    <div class="row new">＋ 新建会话</div>
    <div class="row">插件</div>
    <div class="row">自动化任务</div>
    <div class="row">设置</div>
    <div class="grp">工作区</div>
    <div class="row"><span class="dot"></span>dsh-bloom-theme</div>
    <div class="row"><span class="dot"></span>site-redesign</div>
    <div class="row"><span class="dot"></span>notes-app</div>
  </aside>
  <header class="topbar">
    <span class="mode-chip">Bloom v0.34.0 · 液态玻璃明暗波脊切换</span>
    <span data-anchor></span>
  </header>
  <main data-conversation-content data-content-phase="hero">
    <div class="hero">
      <h1>🚀 驶向未知</h1>
      <div class="sub">选一个工作区开始，或直接聊聊今天要做的事</div>
      <div class="x_composer"><div class="x_card">
        <textarea placeholder="畅所欲言…"></textarea>
        <div class="bar">
          <div class="left"><span class="pill">📁 dsh-bloom-theme</span><span class="pill">⚙ 标准模式</span></div>
          <button class="send" type="button">↑</button>
        </div>
      </div></div>
    </div>
  </main>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(VIDEO_TMP, { recursive: true, force: true })

const SYSTEM_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const executablePath = process.env.BLOOM_CHROMIUM_PATH || (existsSync(SYSTEM_CHROME) ? SYSTEM_CHROME : undefined)

const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
  args: ['--no-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'],
})
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
})
const page = await context.newPage()
const cdp = await context.newCDPSession(page)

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

// 等入场波浪播完再开录，画面从一开始就稳定
await page.waitForTimeout(2000)

mkdirSync(VIDEO_TMP, { recursive: true })
const frames = []
let recording = true
cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
  try {
    if (recording) {
      const idx = frames.length
      const file = `${VIDEO_TMP}/f_${String(idx).padStart(4, '0')}.png`
      writeFileSync(file, Buffer.from(data, 'base64'))
      frames.push({ file, ts: metadata.timestamp || Date.now() / 1000 })
    }
  } finally {
    await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
  }
})
await cdp.send('Page.startScreencast', { format: 'png', maxWidth: 1280, maxHeight: 800, everyNthFrame: 1 })

if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v034-check-light.png' })
await page.waitForTimeout(800)

// 1) 浅色 → 深色：抛物线液态玻璃波脊（Gather 420ms + Run 1280ms）
await page.evaluate(() => window.triggerSweep('dark'))
await page.waitForTimeout(950)
if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v034-check-mid-dark.png' })
await page.waitForTimeout(1150)
if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v034-check-dark.png' })
await page.waitForTimeout(1000)

// 2) 深色 → 浅色：天青蓝晶抛物线波脊回扫
await page.evaluate(() => window.triggerSweep('light'))
await page.waitForTimeout(950)
if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v034-check-mid-light.png' })
await page.waitForTimeout(1250)

recording = false
await cdp.send('Page.stopScreencast').catch(() => {})

if (pageErrors.length) throw new Error(`page errors: ${pageErrors.join(' | ')}`)

await context.close()
await browser.close()

if (frames.length < 10) throw new Error(`too few screencast frames captured: ${frames.length}`)

// 用真实时间戳生成 ffmpeg concat 清单，保证动效节奏与真机完全一致
const lines = []
for (let i = 0; i < frames.length; i++) {
  const dur = i + 1 < frames.length
    ? Math.max(0.03, Math.min(0.6, frames[i + 1].ts - frames[i].ts))
    : 0.4
  lines.push(`file '${frames[i].file}'`)
  lines.push(`duration ${dur.toFixed(4)}`)
}
lines.push(`file '${frames[frames.length - 1].file}'`)
const listPath = `${VIDEO_TMP}/frames.txt`
writeFileSync(listPath, `${lines.join('\n')}\n`)

execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'concat', '-safe', '0', '-i', listPath,
  '-vf', 'fps=18,scale=1024:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=sierra2_4a',
  '-loop', '0',
  OUT_GIF,
])
rmSync(VIDEO_TMP, { recursive: true, force: true })
console.log(`已存 ${OUT_GIF}（${frames.length} 帧）`)
