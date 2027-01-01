#!/usr/bin/env node
/**
 * 发版前检查（preflight）—— `npm run check` 之外的那一层。
 *
 * 两者分工：
 *   npm run check      纯静态、无副作用、无网络 —— 挂在 pre-commit 和 CI 上，每次提交都跑
 *   npm run preflight  要读 git 状态、要连网 —— 发版前手动跑一次
 *
 * 为什么需要它：这个仓库出过的事故里，有一整类是 check 照不到的 ——
 *   · 版本四头分裂（npm 0.6.0 / git 0.6.1 / 工作区 0.6.2 / PR 想发 0.7.0）
 *   · `v0.6.0` tag 指向 0.4.0 的 commit，Publish workflow 因此挂了
 *   · 已合并的僵尸分支堆在远端，分不清哪些还在开发
 *   · awesome-dsh-plugin 的收录条目还写着「four variants」，而我们早就 8 个了；
 *     截图一张都没注册，市场详情页只能从 README 瞎抽
 * 这些都得对照**外部真源**（npm registry / git remote / awesome list）才能发现。
 *
 * 用法：
 *   npm run preflight                   合入修复后在 main 上跑，全绿才能放行 Release PR
 *   npm run preflight -- --candidate    检出 Release PR 的最新提交后跑：版本还没发、tag 还没打，
 *                                       分支与本机安装按候选版判断
 *
 * 发版规则（owner 2026-12-25）：已发现的问题全部修完才能发布。第 8 组据此检查开放 Issue，
 * 查不到结果也算没过；离线时只能看静态项，不能当作发版依据。
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { AWAITING, awaitingRelease, classifyIssues, nonChineseEntries, nonChineseUserCommits } from './preflight-rules.mjs'
import { dirname, resolve } from 'node:path'
import { bundled, extractChangelog, versionSection, visibleSections } from './changelog-lib.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(resolve(root, p), 'utf8')
const sh = (cmd) => {
  try { return execSync(cmd, { cwd: root, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim() }
  catch { return null }
}

let failed = 0, skipped = 0, n = 0
const G = '\x1b[32m', R = '\x1b[31m', Y = '\x1b[33m', D = '\x1b[2m', X = '\x1b[0m'
const head = (t) => console.log(`\n${++n}. ${t}`)
/** gh 的 JSON 输出；失败返回 null，由调用方报错 —— 查询失败不能当成「没有」。 */
const ghJson = (cmd) => { try { return JSON.parse(sh(cmd)) } catch { return null } }
const ok = (m) => console.log(`   ${G}✓${X} ${m}`)
const bad = (m) => { failed++; console.log(`   ${R}✗${X} ${m}`) }
const skip = (m) => { skipped++; console.log(`   ${Y}—${X} ${D}${m}${X}`) }

const pkg = JSON.parse(read('package.json'))
const candidate = process.argv.includes('--candidate')
const online = sh('curl -sf -m 5 -o /dev/null -w "%{http_code}" https://registry.npmjs.org') === '200'

// 标签决定「待发布」区间，先取齐；取不到时下面会按缺标签报错，不会崩
if (online) sh('git fetch -q --tags origin')
const npmVersion = online ? sh(`npm view ${pkg.name} version`) : null

// ── 1. 版本真源：本地三处 + npm + git tag 五方一致 ───────────────
head('版本真源（本地三处 + npm + tag）')
{
  const manifest = JSON.parse(read('.release-please-manifest.json'))['.']
  const srcFiles = []
  const walk = (d) => { for (const e of readdirSync(resolve(root, d), { withFileTypes: true })) {
    const rel = `${d}/${e.name}`
    if (e.isDirectory()) walk(rel); else if (e.name.endsWith('.ts')) srcFiles.push(rel) } }
  walk('src')
  const pv = srcFiles.map((f) => read(f).match(/const PLUGIN_VERSION = '([^']+)'/)?.[1]).filter(Boolean)

  const local = new Set([pkg.version, manifest, ...pv])
  local.size === 1
    ? ok(`本地三处一致：${pkg.version}（package.json / manifest / PLUGIN_VERSION）`)
    : bad(`本地版本不一致：package.json=${pkg.version} manifest=${manifest} PLUGIN_VERSION=${pv.join(',')}`)

  if (online) {
    if (!npmVersion) bad('查不到 npm 上的版本')
    else if (npmVersion === pkg.version) {
      candidate ? bad(`${pkg.version} 已经在 npm 上了，这不是候选版`) : ok(`npm 上是 ${npmVersion}，与本地一致`)
    } else if (candidate) ok(`npm 上是 ${npmVersion}，候选版 ${pkg.version} 尚未发布`)
    else bad(`npm 上是 ${npmVersion}，本地是 ${pkg.version} —— 上一版没发成功，或本地落后`)
  } else skip('离线，跳过 npm 版本核对')

  // tag 必须指向 package.json 里写着同一版本号的 commit —— v0.6.0 曾指向 0.4.0 的 commit，
  // 导致 Publish workflow 的一致性校验失败、包只能手工发
  const tag = `v${pkg.version}`
  if (sh(`git rev-parse -q --verify refs/tags/${tag}`)) {
    const tagged = sh(`git show ${tag}:package.json`)
    const tv = tagged && JSON.parse(tagged).version
    tv === pkg.version
      ? ok(`tag ${tag} 指向的 commit 里 version 也是 ${tv}`)
      : bad(`tag ${tag} 指向的 commit version 是 ${tv} —— tag 打错了 commit（Publish 会因此失败）`)
  } else if (candidate) ok(`tag ${tag} 还没打（Release PR 合并后由 release-please 打）`)
  else bad(`tag ${tag} 不存在 —— 上一版没打标签；如果这是 Release PR 的检出，请加 --candidate`)
}

// ── 2. git 状态：分支 / 同步 / 僵尸分支 ─────────────────────────
head('git 状态（分支 / 与远端同步 / 僵尸分支）')
{
  const branch = sh('git rev-parse --abbrev-ref HEAD')
  const headSha = sh('git rev-parse HEAD')
  if (!candidate) {
    branch === 'main' ? ok('当前在 main') : bad(`当前在 ${branch} —— 本项目发版只从 main 走；检查 Release PR 请加 --candidate`)
  } else if (online) {
    const prs = ghJson("gh pr list --state open --base main --limit 50 --json number,title,headRefName,headRefOid")
    const pr = prs?.find((p) => p.headRefName.startsWith('release-please--') && p.title === `chore(main): release ${pkg.version}`)
    if (!prs) bad('查不到 Release PR（gh 未登录或请求失败）')
    else if (!pr) bad(`没有 ${pkg.version} 的 Release PR`)
    else if (pr.headRefOid !== headSha) bad(`当前提交不是 Release PR #${pr.number} 的最新提交，重新检出再验`)
    else ok(`当前就是 Release PR #${pr.number} 的最新提交`)
  } else skip('离线，跳过 Release PR 核对')

  const dirty = sh('git status --porcelain')
  dirty ? bad(`工作区有未提交改动（${dirty.split('\n').length} 个文件）`) : ok('工作区干净')

  if (online) {
    if (sh('git fetch -q origin') === null) bad('git fetch 失败，下面的同步结果可能过期')
    const ahead = sh('git rev-list --count origin/main..HEAD')
    const behind = sh('git rev-list --count HEAD..origin/main')
    candidate && behind === '0'
      ? ok(`已包含 origin/main 全部提交（另有 ${ahead} 个发版提交）`)
      : ahead === '0' && behind === '0'
      ? ok('与 origin/main 同步')
      : bad(`与 origin/main 不同步：本地领先 ${ahead}、落后 ${behind}`)
  } else skip('离线，跳过远端同步核对')

  // 已并入 main 却还留着的分支 —— 全局规则要求合并后立即删
  const merged = (sh('git branch --merged origin/main') || '')
    .split('\n').map((s) => s.replace(/^[*+]?\s*/, '').trim())
    .filter((b) => b && b !== 'main' && b !== branch)
  merged.length === 0
    ? ok('无已合并的僵尸分支')
    : bad(`这些分支已并入 main 但还没删：${merged.join(', ')}`)

  // 主检出永远是第一条；候选版所在的检出是正在用的，不算残留
  const worktrees = (sh('git worktree list --porcelain') || '').split('\n')
    .filter((l) => l.startsWith('worktree ')).map((l) => l.slice('worktree '.length)).slice(1)
    .filter((path) => path !== sh('git rev-parse --show-toplevel'))
  worktrees.length === 0 ? ok('无残留 worktree') : bad(`残留 worktree：${worktrees.join('、')}`)
}

// ── 3. 展示资源完整性 ───────────────────────────────────────────
head('展示资源（截图齐全 + README 引用不断链）')
{
  // 清单跟着 palette.ts 走，不要在这里再抄一份（抄的那份 2026-11-04 之前已经漏了 7 个变体）。
  const paletteSource = read('src/palette.ts')
  const VARIANTS = [...paletteSource.matchAll(/^  ([a-z]+): \{$/gm)].map((m) => m[1])
  const shots = existsSync(resolve(root, 'assets/screenshots')) ? readdirSync(resolve(root, 'assets/screenshots')) : []
  const missing = []
  for (const v of VARIANTS) for (const m of ['light', 'dark']) {
    if (!shots.includes(`ui-${v}-${m}.png`)) missing.push(`ui-${v}-${m}.png`)
  }
  missing.length === 0
    ? ok(`${VARIANTS.length} 变体 × 明暗 = ${VARIANTS.length * 2} 张截图齐全（另有 ${shots.length - VARIANTS.length * 2} 张辅助图）`)
    : bad(`缺少截图：${missing.join(', ')}`)

  // README 里引用的本地图必须都存在
  const readmes = ['README.md', 'README.en.md'].filter((f) => existsSync(resolve(root, f)))
  const dead = []
  for (const f of readmes) {
    for (const m of read(f).matchAll(/src="(assets\/[^"]+)"/g)) {
      if (!existsSync(resolve(root, m[1]))) dead.push(`${f} → ${m[1]}`)
    }
  }
  dead.length === 0 ? ok(`README 引用的本地图片均存在（${readmes.join(' / ')}）`) : bad(`断链：${dead.join(', ')}`)
}

// ── 4. awesome-dsh-plugin 收录信息是否还准 ─────────────────────
head('awesome-dsh-plugin 收录同步')
{
  const ENTRY = 'https://raw.githubusercontent.com/awesome-dsh-plugin/awesome-dsh-plugin/main/data/plugins/webkubor__dsh-bloom-theme.yml'
  // 收录信息由第三方仓库合并,不该阻塞我们自己的发版 —— 有在途 PR 就记为 pending
  const UP = 'awesome-dsh-plugin/awesome-dsh-plugin'
  const pendingPr = online
    ? sh(`gh pr list --repo ${UP} --author @me --state open --json number,files --jq '[.[] | select(.files[].path | test("dsh-bloom-theme|screenshots.json"))] | .[0].number' 2>/dev/null`)
    : null
  const pending = pendingPr && pendingPr !== 'null' ? pendingPr : null

  if (!online) { skip('离线，跳过收录核对'); }
  else {
    const entry = sh(`curl -sf -m 8 "${ENTRY}"`)
    if (!entry) bad('拉不到收录条目 —— 条目被删了？还是文件名变了？')
    else {
      // 条目描述里的变体数必须跟实际一致（曾长期停留在 four variants）。
      // ⚠️ 判据要跟着 VARIANTS 走，不能钉死某两个数：条目从 four → eight 改过时
      // 这里同步过一次，但后来又 eight → ten（十款中国风命名），正则没跟上，
      // 于是 ten/十款 两边都不匹配 → 落进 bad，把「上游已更正」误报成
      // 「条目过时」（2026-10-28 实测：上游条目早已是 ten variants）。
      // 现在直接从变体名里数，条目报几个就跟几个比。
      // 判据从 src/palette.ts 推，别再在这里抄一份 —— 抄的那份已经过期过两轮
      // （eight → ten → 15），每次改配色都要记得回来改这个数字。
      // 只数 PALETTE 块里的条目 —— VARIANT_LABELS 也是 `  key: {` 形状，
      // 一并数进去会多算 3 个（实测 15 变成 18）。
      const paletteSource = read('src/palette.ts')
      const paletteBlock = paletteSource.slice(
        paletteSource.indexOf('export const PALETTE = {'),
        paletteSource.indexOf('\nexport const VARIANTS'),
      )
      const VARIANT_COUNT = [...paletteBlock.matchAll(/^  ([a-z]+): \{/gm)].length
      const NUM_WORD = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen)\b/i
      const NUM_ZH = /([一二三四五六七八九十]{1,3})/
      const claimed = entry.match(NUM_WORD)?.[1]?.toLowerCase()
        ?? entry.match(NUM_ZH)?.[1]
      const NUM_MAP = {
        one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
        eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
        一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
        十一: 11, 十二: 12, 十三: 13, 十四: 14, 十五: 15,
      }
      const claimedCount = claimed === undefined ? null : (NUM_MAP[claimed] ?? null)
      claimedCount === VARIANT_COUNT
        ? ok(`条目描述的变体数与实际（${VARIANT_COUNT}）一致`)
        : pending
        ? skip(`条目描述还过时（写着 ${claimed ?? '未知'}），但更正 PR #${pending} 在途，等上游合并`)
        : bad(`条目描述的变体数过时（写着 ${claimed ?? '未声明'}）—— 实际已有 ${VARIANT_COUNT} 个变体，去提 PR 更正`)
    }
    // ⚠️ 判据换过一次（2026-11-04）：上游**明确要求**截图留在插件自己的仓库，
    // 由站点按条目去取；共享的 data/screenshots.json 不是条目内容，我们不该往里填。
    // 上游在 PR #6875 里原话：「截图请放在你自己的仓库里，站点会按条目去取」。
    // 原判据反过来去查共享文件、查不到就报「一张都没注册」—— 永远过不了，
    // 而真正要查的是「我们的仓库里有没有可用的市场截图」。
    const marketShots = readdirSync(resolve(root, 'assets/screenshots')).filter((f) => /^ui-.*\.png$/.test(f))
    marketShots.length > 0
      ? ok(`仓库里有 ${marketShots.length} 张市场截图（站点按条目去取，无需登记）`)
      : bad('assets/screenshots 里一张 ui-*.png 都没有 —— 市场详情页没有可用缩略图')
  }
}

// ── 5. 本地 DSH profile 是否真装着当前版本 ─────────────────────
head('本地 DSH profile 装的版本')
{
  const home = process.env.HOME
  const profiles = ['web', 'desktop']
  // 候选版还没发布，本机日常 profile 应当停在已发布的那一版
  const expected = candidate && npmVersion ? npmVersion : pkg.version
  let any = false
  for (const prof of profiles) {
    const pkgPath = `${home}/.dsh/profiles/${prof}/package.json`
    const modPath = `${home}/.dsh/profiles/${prof}/node_modules/${pkg.name}/package.json`
    if (!existsSync(pkgPath)) continue
    any = true
    let declared, installed
    try { declared = JSON.parse(readFileSync(pkgPath, 'utf8')).dependencies?.[pkg.name] } catch {}
    try { installed = JSON.parse(readFileSync(modPath, 'utf8')).version } catch {}
    if (!declared) { skip(`${prof} profile 没声明本插件`); continue }

    // caret 对 0.x 的语义是 >=0.x.y <0.(x+1).0 —— ^0.3.4 **不**匹配 0.8.1。
    // 这个坑真实发生过：web profile 长期声明 ^0.3.4，而 npm run deploy 用 rsync
    // 直接覆盖文件、绕过了依赖声明，所以开发时一直「看着是最新的」；直到某次
    // pnpm install 按声明把插件打回 0.3.4（4 变体、无玻璃），才暴露出来。
    const m = /^[\^~]?(\d+)\.(\d+)\./.exec(declared)
    const cur = /^(\d+)\.(\d+)\./.exec(expected)
    const satisfied = m && cur && declared.startsWith('^') && m[1] === '0'
      ? m[1] === cur[1] && m[2] === cur[2]     // 0.x：caret 锁次版本号
      : installed === expected               // 其余情况以实装版本为准
    // pnpm 11 默认 minimumReleaseAge = 24h（防供应链劫持：不装刚发布的版本）。
    // 本包的作者就是本机用户，风险为零，所以 profile 的 pnpm-workspace.yaml 里
    // 应当豁免它 —— 而且必须写成**不带版本号**的形式。
    // 踩过的坑：原先写的是 '@kubor/dsh-bloom-theme@0.3.4'，只豁免那一个版本，
    // 于是每发一次新版都重新被挡：实测 0.8.0~0.8.5（发布 1.5~3.7h）全部被拦，
    // pnpm 静默回退到 26h 前的 0.4.0，profile 声明也因此长期停在 ^0.3.4。
    // link:/file: 声明是本地软链，不经 registry，minimumReleaseAge 与它无关
    const isLocalLink = /^(link|file):/.test(declared)
    const wsPath = `${home}/.dsh/profiles/${prof}/pnpm-workspace.yaml`
    if (!isLocalLink && existsSync(wsPath)) {
      const ws = readFileSync(wsPath, 'utf8')
      const exact = new RegExp(`['"]${pkg.name.replace('/', '\\/')}@[\\d.]`).test(ws)
      const whole = new RegExp(`['"]${pkg.name.replace('/', '\\/')}['"]`).test(ws)
      if (exact && !whole) {
        bad(`${prof}: minimumReleaseAgeExclude 写成了带版本号的形式 —— 只豁免那一个版本，`
          + `下次发版又会被 24h 的 minimumReleaseAge 挡回旧版。去掉 @x.y.z 即可`)
      } else if (!whole) {
        skip(`${prof}: 未豁免 minimumReleaseAge，刚发布的版本 24h 内装不上`)
      }
    }

    if (installed === expected && satisfied) ok(`${prof}: 声明 ${declared}，实装 ${installed}`)
    else if (installed === expected) bad(`${prof}: 实装 ${installed} 是对的，但声明 ${declared} 不匹配 —— 下次 pnpm install 会把它打回去`)
    else bad(`${prof}: 声明 ${declared} / 实装 ${installed}，应为 ${expected}`)
  }
  if (!any) skip('本机没有 ~/.dsh/profiles，跳过')
}

// ── 上一版 Release 是否配了图 ─────────────────────────────────────
// owner 2026-09-10：「以后你的日志里要加新版的图不能只加文字」。
// 这条只能事后查（图是发完版才补的），所以放在**下一次**发版前 —— 上一版没配图，
// 这次发版前就会被拦下来补。纯文字 changelog 对一个主题项目等于没写。
head('上一版 Release 配图')
if (online) {
  const body = sh('gh release view --json body -q .body 2>/dev/null')
  if (!body) {
    bad('拿不到上一版 Release 正文（gh 未登录或请求失败）')
  } else {
    const hasMedia = /!\[[^\]]*\]\(https?:\/\//.test(body)
      || /<img\s[^>]*src=["']https?:\/\//.test(body)
      || /https:\/\/[^\s)]+\.(?:mp4|mov|webm|gif|webp|png|jpe?g)\b/i.test(body)
      || /https:\/\/github\.com\/user-attachments\/assets\/[0-9a-f-]{36}/i.test(body)
    const tag = sh('gh release view --json tagName -q .tagName 2>/dev/null') || '上一版'
    hasMedia
      ? ok(`${tag} 的 Release 正文里有展示媒体`)
      : bad(`${tag} 的 Release 只有文字 —— 先按 CONTRIBUTING「Release notes 必须配图」补上再发新版。\n`
          + `      拍图前务必注入 scripts/redact-for-shot.js（它会自校验，漏脱敏会直接抛错）`)
  }
} else skip('离线，跳过')

// ── 7. 待发布提交与面板更新说明 ─────────────────────────────────
head('待发布提交与更新说明')
{
  // 区间起点取 HEAD 之前最近的版本标签，不拿当前版本号去猜 —— 候选版的标签本来就还没打，
  // 0.35.2 发版前这里拿到空值直接崩溃，后面的检查一项都没跑。
  const lastTag = sh("git describe --tags --abbrev=0 --match 'v[0-9]*'")
  const log = lastTag && sh(`git log ${lastTag}..HEAD --oneline`)
  if (log === null) bad('找不到上一个版本标签，待发布的提交没法核对（先 git fetch --tags）')
  else {
    const hasFeat = /^[0-9a-f]+\s+feat(\([^)]*\))?!?:/m.test(log)
    let mediaVer = null
    try { mediaVer = JSON.parse(read('release-media.json')).version } catch {}
    // 次版本必须有自己的素材；补丁版沿用同一次版本的。Release PR 的 CI 会强制检查，这里提前提醒
    const minor = (v) => String(v).split('.').slice(0, 2).join('.')
    hasFeat && !candidate && minor(mediaVer) === minor(pkg.version)
      ? skip(`${lastTag} 之后有 feat 提交（下版升次版本），release-media.json 还是 ${mediaVer} —— 合 Release PR 前补新版展示媒体`)
      : ok(`展示媒体配置正常（release-media.json = ${mediaVer ?? '未配置'}）`)

    const english = nonChineseUserCommits(log)
    // 已合入的标题改不了，用户读到的是更新说明：main 上提醒，候选版查说明本身
    if (english.length > 0) skip(`${english.length} 条提交标题是英文，Release PR 的更新说明里要改成中文：\n      ` + english.join('\n      '))
    else ok(`${lastTag} 之后的用户可见提交标题均为中文`)
  }

  // 面板「本版更新」的内容：CHANGELOG 有这一版，就必须能认出条目，且已经打进产物
  const { items } = extractChangelog(read('CHANGELOG.md'), pkg.version, visibleSections(JSON.parse(read('release-please-config.json'))))
  const foreign = nonChineseEntries(versionSection(read('CHANGELOG.md'), pkg.version) ?? '')
  if (foreign.length > 0) bad(`${pkg.version} 的更新说明里有 ${foreign.length} 条英文：\n      ` + foreign.join('\n      '))
  if (items.length === 0) bad(`CHANGELOG 里认不出 ${pkg.version} 的更新条目，面板「本版更新」会是空的`)
  else if (!bundled(read('lib/client.js'), items)) bad(`lib/client.js 里没有 ${pkg.version} 的更新说明，先 npm run build`)
  else ok(`面板「本版更新」有 ${items.length} 条，已打进产物`)
}

// ── 8. 已发现的问题是否全部修完 ─────────────────────────────────
head('已发现的问题是否全部修完')
{
  if (!online) bad('离线，查不了开放 Issue —— 不能据此发版')
  else {
    const issues = ghJson('gh issue list --state open --limit 200 --json number,title,labels,comments')
    if (!issues) bad('查不到开放 Issue（gh 未登录或请求失败）—— 没查到不等于没有')
    else {
      const name = (i) => `#${i.number} ${i.title}`
      const { blocking, waiting, ideas } = classifyIssues(issues)
      blocking.length === 0
        ? ok('没有未修完的问题')
        : bad(`还有 ${blocking.length} 个问题没修完，修完再发：\n      ` + blocking.map(name).join('\n      '))
      if (waiting.length) skip(`修复已发布、等提单人复测（${AWAITING}）：${waiting.map(name).join(' | ')}`)
      if (ideas.length) skip(`需求与提问，不算问题：${ideas.map(name).join(' | ')}`)

      const stale = awaitingRelease(issues)
      stale.length
        ? skip(`含「已在 main」回复，发版后记得回复并关闭：${stale.map(name).join(' | ')}`)
        : ok('没有等发版后关闭的 Issue')
    }

    // 选择器漂移检查比对的宿主版本要跟上正式版，否则宿主改名了也查不出来
    const dsh = sh('npm view @deepseek-ai/dsh version')
    const { target } = JSON.parse(read('scripts/dsh-drift-baseline.json'))
    !dsh ? bad('查不到 DSH 最新版本')
      : dsh === target ? ok(`选择器检查比对的是 DSH 最新版 ${dsh}`)
      : bad(`DSH 最新版是 ${dsh}，选择器检查还在比对 ${target} —— 更新 scripts/dsh-drift-baseline.json 的 target 后重跑 npm run check`)
  }
}

// ── 结果 ────────────────────────────────────────────────────────
console.log()
if (failed) {
  console.log(`${R}${failed} 项未通过${X}${skipped ? D + `，${skipped} 项跳过` + X : ''}\n`)
  process.exit(1)
}
console.log(`${G}全部通过${X}${skipped ? D + `（${skipped} 项跳过）` + X : ''}\n`)
