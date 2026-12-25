/**
 * DSH 语义选择器漂移检查。
 *
 * 为什么需要它：本主题全部靠 `[class*="_语义名"]` 匹配 DSH 的 CSS Module 类名
 * （形如 `wSkVaW_tabs`，hash 后跟语义后缀）。**DSH 改一次名，主题就静默失效一批** ——
 * 不报错、门禁全绿、只是那块样式没了。已经真实发生过两次：
 *   · 2026-09-29 `_turnStatus` 消失 → 「原来好看的渐变动效没了」
 *   · 2026-10-02 `_tableScroll`/`_sessionRow`/`_groupSection` 等消失
 * 现有 check.mjs 只查「没硬编码 hash」，查不出「语义名已经不存在」。
 *
 * 做法：把目标 DSH 版本的 client-ui 包从 npm 并行下到用户级缓存（多个 worktree 共用），
 * 在 client.js 与 lib 内的 *.module.css 里逐个语义名做**子串**匹配
 * （必须用子串：DSH 用的是 class*=，`_composer` 命中 `_composerSeat` 才算对）。
 *
 * 退出码：出现**不在基线里**的缺失 → 1（挡住新漂移）；只有基线内的 → 0 并打印清单。
 * 基线见 scripts/dsh-drift-baseline.json —— 那里记的是「已确认失效但还没改」的名字，
 * 每一条都要写清为什么还没改。
 *
 * 用法：
 *   node scripts/dsh-drift.mjs                # 基线文件里 target 写的 DSH 版本
 *   node scripts/dsh-drift.mjs --dsh 0.3.0-rc.4
 *   node scripts/dsh-drift.mjs --offline      # 只用缓存（CI 无网/快速本地循环）
 *   node scripts/dsh-drift.mjs --update-baseline   # 把当前缺失写进基线（谨慎）
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaultCacheRoot, definesClass, ensureSources, readSources } from './dsh-sources.mjs'

const repoDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const baselinePath = resolve(repoDir, 'scripts/dsh-drift-baseline.json')
const args = process.argv.slice(2)
const offline = args.includes('--offline')
const updateBaseline = args.includes('--update-baseline')
const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'))

/** 目标 DSH 版本：--dsh > 环境变量 > 基线里的 target。
 *  不再探测本机安装：那样每台机器查的版本不同，CI 兜底值还一度比最低支持版本更旧。
 *  target 是否跟上 npm latest 由 preflight 核对。 */
function targetVersion () {
  const i = args.indexOf('--dsh')
  if (i !== -1 && args[i + 1]) return args[i + 1]
  return process.env.DSH_VERSION || baseline.target
}

/**
 * 剥掉注释后的源码 —— 与 scripts/check.mjs 同一份实现（含 `(?<!:)` 那个保护，
 * 免得把 URL 里的 `//` 当行注释吃掉）。
 *
 * ⚠️ 必须先剥再扫：注释里举反例 / 记历史是合法的（本仓大量这么做），
 * 不剥就会把注释里的 `[class*="_xyz"]` 当成真实选择器收进清单。
 * 2026-10-02 Codex 与 Cursor 两个 reviewer 都指出了这一点，实测确实捞出一个
 * 假名字 sessionLogButton —— 它只存在于注释里，源码中根本没有这个选择器。
 */
const stripComments = (code) =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(?<!:)\/\/.*$/gm, '')

/** 主题里所有 `[class*="_语义名"]` 的语义名（去重 + 排序）。 */
function themeNames () {
  const dir = resolve(repoDir, 'src/css')
  const names = new Set()
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.ts')) continue
    const src = stripComments(readFileSync(join(dir, f), 'utf8'))
    for (const m of src.matchAll(/class\*="_([A-Za-z][A-Za-z0-9]*)"/g)) names.add(m[1])
  }
  return [...names].sort()
}

const version = targetVersion()
const names = themeNames()
let sources
try {
  sources = readSources(await ensureSources(version, { root: defaultCacheRoot(), offline }))
} catch (e) {
  console.error(`⚠️  拿不到 DSH ${version} 的源码：${e.message}`)
  // 本地离线开发不拦；CI 里没查成就是没过。
  console.error(process.env.CI ? '    CI 里必须查完，判失败。' : '    漂移检查跳过（不阻塞）—— 但它没跑就等于没查。')
  process.exit(process.env.CI ? 1 : 0)
}

const missing = names.filter((n) => !definesClass(sources, n))
const known = new Set(Object.keys(baseline.names ?? {}))

if (updateBaseline) {
  const next = { ...baseline, names: {} }
  for (const n of missing) next.names[n] = baseline.names?.[n] ?? '待补：说明为什么还没改'
  writeFileSync(baselinePath, `${JSON.stringify(next, null, 2)}\n`)
  console.log(`基线已更新：${missing.length} 个缺失名写入 ${baselinePath}`)
  process.exit(0)
}

console.log(`DSH 语义选择器漂移检查 —— 目标 DSH ${version}`)
console.log(`  主题语义名 ${names.length} 个，目标包里找不到 ${missing.length} 个\n`)

const fresh = missing.filter((n) => !known.has(n))
const stale = Object.keys(baseline.names ?? {}).filter((n) => !missing.includes(n))

for (const n of missing) {
  const isKnown = known.has(n)
  console.log(`  ${isKnown ? '·' : '✗'} _${n}${isKnown ? `  （基线内：${baseline.names[n]}）` : '  ← 新漂移，必须处理'}`)
}
if (stale.length) {
  console.log(`\n  基线里这 ${stale.length} 个名字在目标版本里已经回来了，可以从基线删掉：${stale.join(', ')}`)
}

if (fresh.length) {
  console.error(`\n✗ 出现 ${fresh.length} 个新漂移：${fresh.join(', ')}`)
  console.error('  DSH 改名了 → 主题这些规则已经静默失效。改完再把名字从基线移除。')
  process.exit(1)
}
console.log('\n✓ 没有新漂移（基线内的已知项见上）')
