import { createRequire } from 'node:module'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'

/**
 * dsh-bloom-theme —— node 半侧（cordis plugin）。
 *
 * 本半侧不做任何业务，只提供一个空 apply 让 DSH 的 cordis-plugin-loader
 * 认得这个包。真正的主题逻辑全在浏览器半侧（见 src/client.ts），
 * 经 package.json 的 exports["./client"] 由 dsh.client roster 加载。
 *
 * dsh 自己 `@deepseek-ai/dsh-client-ui-trajectory` 这类零业务插件用的就是
 * named export 形式：
 *   function apply() {}
 *   export { apply }
 *
 * ── 为什么这里空了 ──
 * v0.5.0~0.7.0 曾在这里注册 `/bloom stats`（读本地 git 出代码统计卡）。
 * 2026-08-24 移除：那块功能的浏览器端展示从来没真正工作过 —— 顶栏卡片想读
 * `/bloom-stats.json`，而**没有任何代码提供过这个端点**（实测 404），于是永远
 * fallback 到硬编码的 STATS_SAMPLE，任何用户看到的都是本仓库的示例数字
 * （3864 行 / 45 文件 / 47 提交，项目名固定 dsh-bloom-theme）。
 *
 * 根本矛盾是浏览器端拿不到本地 git 数据，而主题不引入 client↔node 实时桥。
 * 与其留一个假数据的「统计」，不如删干净 —— 本仓库的定位是配色 + 质感 +
 * 切换器（见 README「一句话」与 CONTRIBUTING「范围边界」）。
 * `npm run check` 的 /bloom 子命令白名单现已收紧为空，防止再长回来。
 */

const name = 'bloom'

/** 切换器读 DSH 版本用的只读端点。 */
const DSH_VERSION_PATH = '/api/bloom/dsh-version'
/** 开始窗口本地统计只读端点（仅返回脱敏计数与 Token 汇总）。 */
const HOME_STATS_PATH = '/api/bloom/home-stats'

interface HomeSessionStat {
  at: number
  project: string
  blank: boolean
  subagent: boolean
  turns: number
  steps: number
  inTok: number
  outTok: number
  cacheRead: number
  cacheWrite: number
}

interface HomeModelBucket {
  day: string
  model: string
  provider: string
  calls: number
  total: number
  inTok: number
  outTok: number
  cacheRead: number
}

let statsCache: { projMtime: number; usageMtime: number; json: string } | null = null

function readMtimeMs(filePath: string): number {
  try {
    return existsSync(filePath) ? statSync(filePath).mtimeMs : 0
  } catch {
    return 0
  }
}

function buildHomeStatsJson(): string {
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  const projPath = join(dshHome, 'storages/session_projcache.json')
  const usagePath = join(dshHome, 'storages/dsh_llm_hub_usage.json')
  const projMtime = readMtimeMs(projPath)
  const usageMtime = readMtimeMs(usagePath)
  if (statsCache && statsCache.projMtime === projMtime && statsCache.usageMtime === usageMtime) {
    return statsCache.json
  }

  const sessions: HomeSessionStat[] = []
  const projectsSet = new Set<string>()
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0)

  if (projMtime > 0) {
    try {
      const raw = JSON.parse(readFileSync(projPath, 'utf8'))
      const table = raw?.tables?.sessions
      if (table && typeof table === 'object') {
        for (const entry of Object.values(table) as Record<string, any>[]) {
          const rows = entry?.rows ?? {}
          const meta = rows.sessionListMetadata?.val ?? {}
          const stats = rows.sessionStats?.val ?? {}
          const tok = rows.tokenUsage?.val?.totals ?? {}
          const sub = rows.subagent?.val
          const createdAt = num(entry?.identity?.createdAt)
          const lastAt = num(meta?.lastPromptAt) || createdAt
          if (lastAt <= 0) continue
          const cwd = typeof entry?.identity?.cwd === 'string' ? entry.identity.cwd : ''
          const project = cwd ? (basename(cwd) || 'root') : 'default'
          projectsSet.add(project)
          sessions.push({
            at: lastAt,
            project,
            blank: meta?.blank === true || (num(stats?.turns) === 0 && num(stats?.steps) === 0),
            subagent: Boolean(sub && typeof sub === 'object' && Object.keys(sub).length > 0),
            turns: num(stats?.turns),
            steps: num(stats?.steps),
            inTok: num(tok?.uncachedInputTokens),
            outTok: num(tok?.outputTokens),
            cacheRead: num(tok?.cacheReadTokens),
            cacheWrite: num(tok?.cacheWriteTokens),
          })
        }
      }
    } catch { /* ignore unreadable storage */ }
  }

  const bucketMap = new Map<string, HomeModelBucket>()
  if (usageMtime > 0) {
    try {
      const raw = JSON.parse(readFileSync(usagePath, 'utf8'))
      const records = raw?.tables?.records
      if (records && typeof records === 'object') {
        for (const rec of Object.values(records) as Record<string, any>[]) {
          const at = num(rec?.at)
          const model = typeof rec?.model === 'string' && rec.model ? rec.model : ''
          if (at <= 0 || !model) continue
          const d = new Date(at)
          const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
          const provider = typeof rec?.provider === 'string' ? rec.provider : ''
          const key = `${day}\t${model}\t${provider}`
          let bucket = bucketMap.get(key)
          if (!bucket) {
            bucket = { day, model, provider, calls: 0, total: 0, inTok: 0, outTok: 0, cacheRead: 0 }
            bucketMap.set(key, bucket)
          }
          bucket.calls += 1
          const inTok = num(rec?.inputTokens)
          const outTok = num(rec?.outputTokens)
          const cacheRead = num(rec?.cacheReadTokens)
          const total = num(rec?.totalTokens) || (inTok + outTok + cacheRead + num(rec?.cacheWriteTokens))
          bucket.inTok += inTok
          bucket.outTok += outTok
          bucket.cacheRead += cacheRead
          bucket.total += total
        }
      }
    } catch { /* ignore unreadable usage */ }
  }

  const json = JSON.stringify({
    ok: true,
    now: Date.now(),
    projects: Array.from(projectsSet).sort((a, b) => a.localeCompare(b)),
    sessions,
    modelBuckets: Array.from(bucketMap.values()),
  })
  statsCache = { projMtime, usageMtime, json }
  return json
}

/**
 * 读出宿主 DSH 的版本号。
 *
 * 浏览器半侧拿不到它 —— `__DSH_BOOT__` 只给得出 7 位 commit rev，于是切换器上
 * 长期显示一串 hash 加「本地版本读不到」（owner 2026-09-15 连续两次指出）。
 * 桌面端的应用版本在 app.asar/dsh/package.json；Web/CLI 环境则读取
 * `@deepseek-ai/dsh/package.json`。两者可能不同，不能拿内嵌 DSH 包版本冒充桌面应用版本。
 *
 * 这不违反本仓库「不引入 client↔node 实时桥」的定位：那条说的是 /bloom stats
 * 那种需要持续同步本地 git 状态的功能；读一个静态版本号是一次性的、只读的、
 * 零状态的，和实时桥不是一回事。判断标准是「要不要持续同步」，不是「有没有端点」。
 */
/**
 * 判断宿主是桌面端 app 还是 Web UI / CLI。
 *
 * 判据用**能力**而不是某个字符串常量 —— 那类常量换过名（0.2.0 换过桥，
 * 详见 src/version.ts 的注释）。这里用两个互相独立的证据：
 *   · 进程跑在 .app 里 —— 桌面端由 Electron 启动，execPath 必然含 .app/Contents/
 *   · 桌面运行时清单存在且自称 dsh-desktop-runtime
 * 两者同时成立才算桌面端：单看任一条都可能误判（Electron 也可能跑 CLI 工具，
 * 而 .app 目录也可能只是恰好在磁盘上）。
 *
 * ⚠️ 判不出时返回 'unknown'，**不要**默认当成 web：
 *   跑在 .app 里却读不到运行时清单，多半是桌面端，只是这份清单读不出来
 *   （打包结构变了、或 fs 读不了归档）。此时报 'web' 会在真实桌面端上
 *   显示「Web」标签 —— 恰好在版本号已经回退到内嵌包的时候，误导性最强。
 *   交给浏览器侧按桌面桥兜底，兜不住就不显示标签。
 */
type HostPlatform = 'desktop' | 'web' | 'unknown'

function detectPlatform(): { platform: HostPlatform; desktopVersion?: string } {
  const appMarker = '.app/Contents/'
  const appIndex = process.execPath.indexOf(appMarker)
  if (process.platform === 'darwin' && appIndex !== -1) {
    try {
      const appRoot = process.execPath.slice(0, appIndex + '.app'.length)
      const runtimePath = join(appRoot, 'Contents/Resources/app.asar/dsh/package.json')
      const runtime: { name?: unknown; version?: unknown } = JSON.parse(readFileSync(runtimePath, 'utf8'))
      if (runtime.name === '@deepseek-ai/dsh-desktop-runtime' && typeof runtime.version === 'string') {
        return { platform: 'desktop', desktopVersion: runtime.version }
      }
    } catch { /* 清单读不出来 —— 形态未知，交给浏览器侧兜底 */ }
    return { platform: 'unknown' }
  }
  return { platform: 'web' }
}

function readDshVersion(detected: { platform: HostPlatform; desktopVersion?: string }): { version: string; error?: undefined } | { version?: undefined; error: string } {
  try {
    // 桌面宿主由 Electron 启动：它的 fs 可读取 app.asar 内的文件。
    // 内嵌的 @deepseek-ai/dsh 包可能比桌面应用落后（实测 rc.5 桌面端旧端点报 rc.3），
    // 版本提示必须读取桌面运行时清单；读不到时才沿用原来的 npm 包版本。
    if (detected.desktopVersion) return { version: detected.desktopVersion }
    const require = createRequire(import.meta.url)
    const pkgPath = require.resolve('@deepseek-ai/dsh/package.json')
    const pkg: { version?: unknown } = JSON.parse(readFileSync(pkgPath, 'utf8'))
    if (typeof pkg.version === 'string') return { version: pkg.version }
    return { error: 'version field missing or non-string' }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return { error: msg }
  }
}

/** 本插件用到的 cordis ctx 子集 —— 不引入完整 @types/cordis 也能类型守门。 */
interface BloomCtx {
  effect?: (fn: () => void) => void
  webServer?: {
    register: (route: {
      kind: 'exact'
      path: string
      handler: (request: IncomingMessage, response: ServerResponse) => void
    }, label?: string) => unknown
  }
}

function apply(ctx: BloomCtx) {
  ctx.effect?.(() => ctx.webServer?.register({
    kind: 'exact',
    path: DSH_VERSION_PATH,
    handler: (request, response) => {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { allow: 'GET, HEAD' })
        response.end()
        return
      }
      const detected = detectPlatform()
      const result = readDshVersion(detected)
      // 形态未知时**不下发** platform：浏览器侧还能用桌面桥兜底。
      // 下发一个错的 'web' 反而会把桌面端标成 Web（Codex PR #72 P2）。
      const platform = detected.platform === 'unknown' ? {} : { platform: detected.platform }
      const body = JSON.stringify(
        result.version !== undefined
          ? { ok: true as const, version: result.version, ...platform }
          : { ok: false as const, reason: result.error ?? 'unknown', ...platform }
      )
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' })
      response.end(body)
    }
  }, 'dsh-bloom-theme: dsh version route'))
  ctx.effect?.(() => ctx.webServer?.register({
    kind: 'exact',
    path: HOME_STATS_PATH,
    handler: (request, response) => {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { allow: 'GET, HEAD' })
        response.end()
        return
      }
      const body = buildHomeStatsJson()
      response.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
      })
      response.end(request.method === 'HEAD' ? undefined : body)
    }
  }, 'dsh-bloom-theme: home stats route'))
}

export const inject = ['webServer']

export { apply, name }
