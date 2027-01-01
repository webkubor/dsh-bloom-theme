/**
 * v0.35.0 本版媒体采集：fixture 路线（零真实会话数据），展示流星密度新增的「不显示」档（#186）。
 *
 * 画面内容：深色雾蓝 + 漫天星辰背景，右侧是真实的 设置 › Bloom 细节面板（buildDetailEl）。
 *   1. 流星密度「密集」：流星划过
 *   2. 点「不显示」：流星全部停下，只留星空
 *   3. 点回「标准」：流星恢复，循环
 *
 * 用法：node scripts/shot-v035-media.mjs
 * 产物：assets/showcase/v0.35.0/bloom-demo-v0.35.0.gif
 */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const OUT_DIR = `${ROOT}assets/showcase/v0.35.0`
const OUT_GIF = `${OUT_DIR}/bloom-demo-v0.35.0.gif`
const VIDEO_TMP = `${ROOT}.bloom-media-video-tmp`
const DEBUG_SHOTS = process.env.BLOOM_DEBUG_SHOTS === '1'

const { outputFiles } = await build({
  stdin: {
    contents: `
      import './test/slot-fixture.mjs';
      import { makeLocale } from './test/fixtures/locale.mjs';
      import { buildSparkles, applyMeteorDensity, writeMeteorDensity } from './src/starlight.ts';
      import { buildDetailEl } from './src/settings.ts';
      import { buildBloomCSS } from './src/tokens.ts';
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
        writeMeteorDensity('dense');
        applyMeteorDensity(document, 'dense');
        document.body.appendChild(buildSparkles(document, 8));
        document.querySelector('[data-panel]').appendChild(buildDetailEl());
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

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; }
  body {
    margin: 0; height: 100vh; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    color: var(--dsw-alias-label-primary, #e6eef0);
    background: var(--dsw-alias-bg-base, #12181b);
  }
  .caption {
    position: fixed; left: 48px; top: 40px; z-index: 6;
    font-size: 13px; font-weight: 600; padding: 5px 12px; border-radius: 999px;
    color: var(--bloom-accent);
    background: color-mix(in oklch, var(--bloom-accent) 14%, transparent);
    border: 1px solid color-mix(in oklch, var(--bloom-accent) 30%, transparent);
  }
  .hint { position: fixed; left: 48px; top: 84px; z-index: 6; font-size: 22px; font-weight: 700; }
  .panel {
    position: fixed; right: 40px; top: 40px; bottom: 40px; width: 460px; z-index: 6;
    display: flex; flex-direction: column; padding: 18px 20px; border-radius: 16px;
    background: var(--dsw-alias-bg-layer-1, rgba(28, 34, 38, .78));
    border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, .09));
    box-shadow: 0 18px 48px rgba(0, 0, 0, .35);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
  }
  .panel h2 { margin: 0 0 12px; font-size: 15px; }
  .panel [data-panel] { flex: 1; min-height: 0; overflow: auto; padding-bottom: 12px; }
</style></head>
<body data-ds-dark-theme="true" data-bloom-variant="mist" data-bloom-glass="liquid" data-bloom-ambience-dark="galaxy" data-bloom-ambience-light="wash">
  <span class="caption">Bloom v0.35.0 · 流星密度新增「不显示」</span>
  <div class="hint">只要星空，不要流星</div>
  <section class="panel"><h2>设置 › Bloom</h2><div data-panel></div></section>
</body></html>`

mkdirSync(OUT_DIR, { recursive: true })
rmSync(VIDEO_TMP, { recursive: true, force: true })

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
const page = await context.newPage()
const cdp = await context.newCDPSession(page)
const pageErrors = []
page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 200)))

await page.route('https://bloom.test/**', (route) => route.request().url() === 'https://bloom.test/'
  ? route.fulfill({ contentType: 'text/html', body: html })
  : route.fulfill({ status: 404, body: '' }))
await page.goto('https://bloom.test/', { waitUntil: 'domcontentloaded' })
await page.addScriptTag({ content: outputFiles[0].text })
await page.evaluate(() => window.initDemo())

// 把流星组滚进面板可视区
const noneBtn = page.locator('[data-meteor-density="none"]')
await noneBtn.evaluate((el) => el.closest('.dsh-bloom-group__body, [data-meteor-group]')?.scrollIntoView({ block: 'center' }) ?? el.scrollIntoView({ block: 'center' }))
await page.waitForTimeout(2500)

const visibleMeteors = () => page.evaluate(() =>
  [...document.querySelectorAll('.s-met')].filter((el) => getComputedStyle(el).display !== 'none').length)
const before = await visibleMeteors()

mkdirSync(VIDEO_TMP, { recursive: true })
const frames = []
let recording = true
cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
  try {
    if (recording) {
      const file = `${VIDEO_TMP}/f_${String(frames.length).padStart(4, '0')}.png`
      writeFileSync(file, Buffer.from(data, 'base64'))
      frames.push({ file, ts: metadata.timestamp || Date.now() / 1000 })
    }
  } finally {
    await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
  }
})
await cdp.send('Page.startScreencast', { format: 'png', maxWidth: 1280, maxHeight: 800, everyNthFrame: 1 })

if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v035-dense.png' })
await page.waitForTimeout(2600)
await noneBtn.click()
await page.waitForTimeout(300)
const after = await visibleMeteors()
if (DEBUG_SHOTS) await page.screenshot({ path: '/tmp/v035-none.png' })
await page.waitForTimeout(2600)
await page.locator('[data-meteor-density="standard"]').click()
await page.waitForTimeout(2000)

recording = false
await cdp.send('Page.stopScreencast').catch(() => {})
await context.close()
await browser.close()

if (pageErrors.length) throw new Error(`page errors: ${pageErrors.join(' | ')}`)
if (!(before > 0 && after === 0)) throw new Error(`expected meteors to disappear: before=${before} after=${after}`)
if (frames.length < 10) throw new Error(`too few screencast frames captured: ${frames.length}`)

const lines = []
for (let i = 0; i < frames.length; i++) {
  const dur = i + 1 < frames.length ? Math.max(0.03, Math.min(0.6, frames[i + 1].ts - frames[i].ts)) : 0.4
  lines.push(`file '${frames[i].file}'`, `duration ${dur.toFixed(4)}`)
}
lines.push(`file '${frames[frames.length - 1].file}'`)
const listPath = `${VIDEO_TMP}/frames.txt`
writeFileSync(listPath, `${lines.join('\n')}\n`)

execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'concat', '-safe', '0', '-i', listPath,
  '-vf', 'fps=15,scale=1024:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256:stats_mode=diff[p];[s1][p]paletteuse=dither=sierra2_4a',
  '-loop', '0',
  OUT_GIF,
])
rmSync(VIDEO_TMP, { recursive: true, force: true })
console.log(`已存 ${OUT_GIF}（${frames.length} 帧，流星可见 ${before} → ${after}）`)
