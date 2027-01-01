#!/usr/bin/env node
/**
 * 发布前自检 —— 三件事，全部是真会出问题的地方，不是摆设：
 *
 *   1. 打包契约：dsh.bundle / cordis.patch.yml / files 白名单
 *      awesome-dsh-plugin 明写「最常见的被拒原因是只声明 dsh.client」，
 *      而漏了 files 白名单会让装上的包缺 patch 文件。
 *   2. 配色无障碍：8 组「主色 + 底色」的 WCAG 对比度必须 ≥ 4.5:1
 *      petal / ripple 的亮色主色曾是 3.55:1 / 3.02:1，改色值极易再次破线。
 *   3. 前景色 token 反模式：inline-code 之类的背景色变量不得写成裸色值
 *      暗色下前景近白，当背景用会得到 1.2:1 的白底白字。
 *   4. 选择器稳定性：禁止硬编码 DSH 的 <hash>_<语义名> 类名
 *      hash 随 DSH 每次构建变化，写死会在升级后**静默失效**（无报错无告警）。
 *   5. 范围边界（棘轮）：/bloom 子命令与顶层 CSS 常量都是白名单
 *      本项目定位是「配色 + 质感 + 切换器」，越界功能已冻结，新增一律先撞这道闸门。
 *
 * 前 3 条是「改坏了会报错」，后 2 条是「改偏了会报错」—— 后者是本项目真正
 * 反复失血的地方（详见 DEV_NOTES「约束写了但没有闸门」）。规则只写在文档里
 * 等于没写：CONTRIBUTING 早就规定了选择器写法，仍然出现了 .VOzbGW_overlay。
 *
 * 用法：npm run check（CI 与本地同一份）
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(resolve(root, p), 'utf8')

/**
 * 递归读 src/ 下所有 .ts，返回 [{ path, code }]。
 *
 * 为什么不读 lib/：那是 **产物**，形态由打包器决定。这些闸门原本从
 * lib/client.js 正则匹配 `const PLUGIN_ID = '...'`，改用 esbuild 打包后产物变成
 * `var PLUGIN_ID = "..."`，两道闸门当场误报；而 CSS 常量白名单扫的是单个
 * src/client.ts，CSS 拆到 src/css/ 之后它扫到 0 个常量 —— **静默失效**，
 * 比误报更危险。源码才是唯一真源，且形态不随构建方式变化。
 */
function readSrc() {
  const out = []
  const walk = (dir) => {
    for (const e of readdirSync(resolve(root, dir), { withFileTypes: true })) {
      const rel = `${dir}/${e.name}`
      if (e.isDirectory()) walk(rel)
      else if (e.name.endsWith('.ts')) out.push({ path: rel, code: read(rel) })
    }
  }
  walk('src')
  return out
}
/** 剥掉注释后的源码（注释里举反例/记历史是合法的） */
const stripComments = (code) =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(?<!:)\/\/.*$/gm, '')

const SRC = readSrc()
const SRC_ALL = SRC.map((f) => f.code).join('\n')
const SRC_CODE = SRC.map((f) => stripComments(f.code)).join('\n')

let failed = 0
const ok = (m) => console.log(`  [32m✓[0m ${m}`)
const bad = (m) => { failed++; console.log(`  [31m✗[0m ${m}`) }

// ── 1. 打包契约 ────────────────────────────────────────────────
console.log('\n打包契约')
const pkg = JSON.parse(read('package.json'))

pkg.dsh?.bundle?.patch
  ? ok(`dsh.bundle.patch = ${pkg.dsh.bundle.patch}`)
  : bad('缺 dsh.bundle.patch —— 装上也进不了 boot graph，且不符合 awesome 收录门槛')

try {
  const patch = read('cordis.patch.yml')
  patch.includes(pkg.name)
    ? ok(`cordis.patch.yml 引用的包名与 package.json 一致（${pkg.name}）`)
    : bad(`cordis.patch.yml 里的包名与 package.json 不一致，应为 ${pkg.name}`)
} catch {
  bad('cordis.patch.yml 不存在')
}

for (const f of ['cordis.patch.yml', 'lib']) {
  pkg.files?.includes(f)
    ? ok(`files 白名单含 ${f}`)
    : bad(`files 白名单漏了 ${f} —— 发布出去会缺文件`)
}

pkg.publishConfig?.access === 'public'
  ? ok('publishConfig.access = public')
  : bad('scoped 包缺 publishConfig.access=public，发布会失败')

// exports 声明的入口必须真的存在于产物里 —— issue #19
//
// 症状：profile 声明了本插件，但组合出来的 client roster 不含 ./client 入口，
// 宿主反复请求 /plugins/@webkubor/dsh-bloom-theme/client.js 拿 404，主题静默不可用。
// package.json 侧的契约（exports["./client"] + dsh.client）看着完全正确，
// 所以光读 package.json 查不出来 —— 必须对着产物验。
//
// 注意这和文件顶部「为什么不读 lib/」不冲突：那条禁的是**用正则去产物里匹配内容**
// （打包器一换就静默失效）；这里只断言「声明的文件存不存在」，是契约验证本身，
// 打包器怎么变都不影响这个判据。
//
// 时机：prepublishOnly 是 build && check，跑到这里 lib/ 一定是新鲜产物。
// 单独跑 npm run check 时 lib/ 可能还没构建，这种情况只提示、不判失败，
// 否则本地每次 check 都红，久了就没人看了。
if (!existsSync(resolve(root, 'lib'))) {
  console.log(`  [33m·[0m lib/ 不存在，跳过产物校验（先 npm run build；发布走 prepublishOnly 一定会验）`)
} else {
  for (const [sub, cond] of Object.entries(pkg.exports ?? {})) {
    const target = typeof cond === 'string' ? cond : cond?.default
    if (!target || !target.startsWith('./lib/')) continue // package.json 自身等非产物入口不验
    existsSync(resolve(root, target))
      ? ok(`exports["${sub}"] → ${target} 产物存在`)
      : bad(`exports["${sub}"] 声明了 ${target}，但产物里没有 —— 装上后宿主请求这个入口会 404，主题静默不可用（issue #19）`)
  }
}

// dsh.client 声明了就必须有对应的 ./client 导出：awesome-dsh-plugin 明写
// 「最常见的被拒原因是只声明 dsh.client」——两边只写一半，宿主同样取不到入口
if (pkg.dsh?.client) {
  pkg.exports?.['./client']
    ? ok('dsh.client 与 exports["./client"] 成对声明')
    : bad('声明了 dsh.client 却没有 exports["./client"] —— 宿主按 exports 解析，取不到客户端入口')
}

// 包名与源码里的 PLUGIN_ID 必须一致，否则 loader 注册对不上
const idMatch = SRC_ALL.match(/const PLUGIN_ID = '([^']+)'/)
idMatch?.[1] === pkg.name
  ? ok(`PLUGIN_ID 与包名一致（${pkg.name}）`)
  : bad(`PLUGIN_ID (${idMatch?.[1]}) 与包名 (${pkg.name}) 不一致 —— DSH 会报 "loaded without registering"`)

// ── 2. 配色无障碍 ──────────────────────────────────────────────
// 已交给 ui-craft（npm run check:contrast / CI 单独一步）。
// 它按 4 个变体逐组检查 8 组「主色+底色」，不达标时直接反推出该改成多少。
// 此处不再重复实现 —— 两份算法各写一遍必然漂移。

// ── 2.5 文档里教的命令必须真实存在 ─────────────────────────────
console.log('\n文档命令有效性')

// README 教用户跑 `npm run publish` 跑了很久 —— 而那个 script 因为撞 npm 生命周期
// 钩子早就删了，照着文档做会直接报错。文档与代码脱节没有任何东西会报警，
// 除非把它变成一条断言。
{
  const scripts = new Set(Object.keys(pkg.scripts || {}))
  const docs = ['README.md', 'README.en.md', 'CONTRIBUTING.md']
  const stale = []
  for (const f of docs) {
    let text
    try { text = read(f) } catch { continue }
    for (const m of text.matchAll(/npm run ([a-z][a-z0-9:-]*)/g)) {
      if (!scripts.has(m[1])) stale.push(`${f} → npm run ${m[1]}`)
    }
  }
  const uniq = [...new Set(stale)]
  uniq.length === 0
    ? ok(`文档提到的 npm 脚本全部存在（${scripts.size} 个脚本）`)
    : bad(`文档教了不存在的命令：${uniq.join(', ')} —— 照着做会报错`)
}

// ── 3. 前景色 token 反模式 ─────────────────────────────────────
console.log('\n前景色 token 反模式')

// inline-code 是背景色变量：给裸 oklch 值几乎必然是按文字色给的，暗色下会翻车
const inlineCode = [...SRC_ALL.matchAll(/--dsw-alias-markdown-inline-code:\s*([^;]+);/g)].map((m) => m[1].trim())
const badInline = inlineCode.filter((v) => /^oklch\(/.test(v))
badInline.length === 0
  ? ok(`markdown-inline-code 全部走变量（${inlineCode.length} 处）`)
  : bad(`markdown-inline-code 有 ${badInline.length} 处写成裸色值：${badInline.join(', ')} —— 它是背景色，按文字色给值会得到极低对比度`)

// 暗色阴影必须是纯黑，不能用前景色 mix
const darkShadow = SRC_ALL.match(/--bloom-shadow:[^;]*\$\{dark \? '([^']+)'/)
darkShadow?.[1]?.includes('rgba(0,0,0')
  ? ok('暗色阴影使用纯黑')
  : bad('暗色阴影未使用纯黑 —— 用前景色 mix 会渲染成白雾')

// button-primary-dimmed 是官方定义的「主按钮填充上的文字色」，与 fill 反向
// （官方亮色 fill #0f1115 / dimmed #ebeef2，暗色 fill #f9fafb / dimmed #43454a）。
// 而 bloom 的 fill 就是 accent，所以 dimmed 一旦由 accent 派生（mix(accent, 85)
// 这种「淡化」写法），就是同色相文字叠同色相底 → 对比度趋 0，按钮字不可见。
// 第三方插件按官方语义直接把它当文字色用（@opendsh/dsh-plugin-scheduled-tasks 的
// .dshst-btn-primary / .dshst-tab-active），于是全线中招 —— issue #16 就是这么来的。
// 正解取 bg：accent 与 bg 在明暗之间反向翻转，两个主题都成立，且 accent×bg
// 的 L 值本来就按 WCAG AA 校准过（palette.ts 顶部注释）。
const dimmedVals = [...SRC_CODE.matchAll(/--dsw-alias-button-primary-dimmed:\s*([^;]+);/g)].map((m) => m[1].trim())
const badDimmed = dimmedVals.filter((v) => /\$\{\s*(mix\(\s*)?a[LD]?\b/.test(v))
dimmedVals.length > 0 && badDimmed.length === 0
  ? ok(`button-primary-dimmed 与 fill 反向（${dimmedVals.length} 处，全部取 bg）`)
  : bad(
      dimmedVals.length === 0
        ? '找不到 button-primary-dimmed 定义 —— 闸门失效，请检查正则'
        : `button-primary-dimmed 有 ${badDimmed.length} 处由 accent 派生：${badDimmed.join(', ')}\n` +
          `    → 它是「fill 上的文字色」而 fill 就是 accent，同色相叠同色相对比度趋 0（#16）。取 \${bg} 系列。`,
    )

// ── 1.5 scripts 不得撞 npm 生命周期钩子 ────────────────────────
console.log('\nscripts 命名')

// npm 会在特定时机**自动**执行同名 script。踩过的坑：package.json 里定义了
// `"publish": "... && npm publish"`，而 `publish` 本身就是 npm 的生命周期钩子 ——
// CI 跑 `npm publish` 成功后，npm 自动触发这个 script，里面又 `npm publish` 一次，
// 第二次撞 `403 You cannot publish over the previously published versions`。
// 结果：包其实发成功了，Publish workflow 却永远标红（v0.7.0 实际发生）。
// `prepublishOnly` / `prepare` / `prepack` 是有意使用的钩子，不在禁用名单里。
const HOOK_NAMES = ['publish', 'prepublish', 'postpublish', 'install', 'preinstall', 'postinstall',
  'version', 'preversion', 'postversion', 'uninstall', 'preuninstall', 'postuninstall']
const clashes = Object.keys(pkg.scripts || {}).filter((n) => HOOK_NAMES.includes(n))
clashes.length === 0
  ? ok(`无 script 撞 npm 生命周期钩子（${Object.keys(pkg.scripts || {}).length} 个 script）`)
  : bad(
      `这些 script 名与 npm 生命周期钩子同名，会被自动触发：${clashes.join(', ')}\n` +
        `    → 改个名字（如 release:npm）。同名 script 里再调用同名命令会无限递归/撞 403。`,
    )

// ── 3.5 版本真源唯一性 ─────────────────────────────────────────
console.log('\n版本真源')

// 版本号有三处副本：package.json（npm）、.release-please-manifest.json（release-please
// 的账本）、src/client.ts 的 PLUGIN_VERSION（浏览器端读不到 package.json，只能内置）。
// 三处必须一致，否则会出现「npm 上 0.6.0 / git 里 0.6.1 / UI 显示 0.6.2」这种
// 四头分裂（2026-08-24 实际发生过，根因见 DEV_NOTES）。
// release-please 靠 extra-files + 行尾 x-release-please-version 标记同时 bump
// package.json 与 src/client.ts，所以 release PR 的 CI 也能过这道闸门。
const manifestVer = JSON.parse(read('.release-please-manifest.json'))['.']
const pluginVer = SRC_ALL.match(/const PLUGIN_VERSION = '([^']+)'/)?.[1]

manifestVer === pkg.version
  ? ok(`release-please manifest 与 package.json 一致（${pkg.version}）`)
  : bad(`manifest (${manifestVer}) ≠ package.json (${pkg.version}) —— 别手工改版本号，交给 release-please`)

pluginVer === pkg.version
  ? ok(`PLUGIN_VERSION 与 package.json 一致（${pkg.version}）`)
  : bad(
      `PLUGIN_VERSION (${pluginVer}) ≠ package.json (${pkg.version})\n` +
        `    → 跑 npm run sync-version，或检查 src/client.ts 行尾的 x-release-please-version 标记是否被删。`,
    )

// release-please 的 extra-files 指向的文件必须真的存在、且带 x-release-please-version
// 标记，否则 release PR 只 bump package.json、源码里的版本号原地不动 —— 而这种漂移
// 只有发版后在页面上才看得出来。2026-08-24 把 client.ts 拆成 10 个模块、
// PLUGIN_VERSION 搬到 meta.ts 时就漂了一次。
const rpCfg = JSON.parse(read('release-please-config.json'))
const extraFiles = (rpCfg.packages?.['.']?.['extra-files'] || []).map((f) => (typeof f === 'string' ? f : f.path))
if (extraFiles.length === 0) {
  bad('release-please 未配置 extra-files —— 源码里的 PLUGIN_VERSION 不会被 bump')
} else {
  const broken = extraFiles.filter((f) => {
    try { return !read(f).includes('x-release-please-version') } catch { return true }
  })
  broken.length === 0
    ? ok(`release-please extra-files 均带 x-release-please-version 标记（${extraFiles.join(', ')}）`)
    : bad(`extra-files 指向的文件缺标记或不存在：${broken.join(', ')} —— release PR 不会 bump 它`)
}

// 第 4 处副本：编译产物 lib/client.js。上面三道闸门查的都是「源码与账本」，
// 唯独漏了「源码 → bundle」。release PR 只改 package.json 和 extra-files（src/meta.ts），
// 不会重跑 bundle，于是 lib/client.js 里的 PLUGIN_VERSION 原地不动。
// 2026-09-28 实际撞上：package.json 已是 0.15.1，lib/client.js 还写着 0.15.0 ——
// 浏览器加载的是 bundle，所以 UI 显示的版本号会退回到上一个版本。
// 这道闸门把「改了版本号必须重编」变成 CI 拦得住的事，而不是靠人记得。
const builtVer = read('lib/client.js').match(/PLUGIN_VERSION\s*=\s*["']([^"']+)["']/)?.[1]
builtVer === pkg.version
  ? ok(`lib/client.js 编译产物版本一致（${builtVer}）`)
  : bad(
      `lib/client.js 里 PLUGIN_VERSION (${builtVer}) ≠ package.json (${pkg.version})\n` +
        `    → 跑 npm run build 让 bundle 跟上；release PR 只改源码不重编，浏览器读到的是旧版本号。`,
    )

// ── 3.8 --bloom-* 变量引用必须都有定义 ─────────────────────────
console.log('\n自有 CSS 变量引用')

// 这次踩的坑：更新横幅写了 var(--bloom-glass-bg, rgba(255,255,255,0.72)) 和
// var(--bloom-tx, inherit) —— 这两个变量**从来没定义过**，于是背景 fallback 成
// 一个「亮色」假设的浅白底、文字 fallback 成 inherit（暗色主题的近白），
// 浅白底 + 近白字实测只有 1.62:1，「（当前 x.y.z）」叠了 opacity 后 1.38:1。
//
// 关键是它躲在 client.ts 的内联 <style> 里，既不在 src/css/ 也不是顶层 CSS 常量，
// CSS 白名单和视觉审计都扫不到；而横幅只在「有新版可用」时出现，跑审计时通常
// 已是最新版，所以它烂了很久没人发现。
//
// --bloom-* 是我们自己的命名空间，可以穷举 —— 引用了没定义的一律 fail。
// （--dsw-alias-* 由 DSH 定义，无法穷举，不在此列。）
{
  // 用剥注释后的源码 —— 注释里复述「原先写的是 var(--bloom-tx)」是合法的
  const defined = new Set([
    // 行首、`;`、`{` 或模板串起头之后都算声明位置 —— 内联 style 是把一串
    // 声明写在同一行的（poemStyle 就是），只认行首会把它们漏成"未定义"。
    ...[...SRC_CODE.matchAll(/(?:^|[;{`])\s*(--bloom-[a-z0-9-]+)\s*:/gm)].map((m) => m[1]),
    // @property 也是定义（而且是更正式的那种：带 syntax / initial-value，
    // 声明后才能在 keyframes 里被插值）。2026-09-10 漏过一次：--bloom-spin
    // 只在 @property 里声明、在 keyframes 写成 `to { --bloom-spin: 360deg }`
    // 同一行，上面那条按行首匹配的正则扫不到，误报成"未定义"。
    ...[...SRC_CODE.matchAll(/@property\s+(--bloom-[a-z0-9-]+)/g)].map((m) => m[1]),
  ])
  const referenced = [...SRC_CODE.matchAll(/var\(\s*(--bloom-[a-z0-9-]+)/g)].map((m) => m[1])
  const undef = [...new Set(referenced)].filter((v) => !defined.has(v))
  undef.length === 0
    ? ok(`${new Set(referenced).size} 个 --bloom-* 引用全部有定义（共定义 ${defined.size} 个）`)
    : bad(
        `引用了未定义的自有变量：${undef.join(', ')}\n` +
          `    → 它们会静默 fallback 到第二参数，颜色完全脱离主题控制。\n` +
          `      要么在 tokens.ts 里定义，要么改用已有 token。`,
      )
}

// ── 4. 选择器稳定性：禁止硬编码 DSH hash 类名 ──────────────────
console.log('\n选择器稳定性')

// 源码是唯一真源（lib/ 是产物）。DSH 类名形如 wSkVaW_root / VOzbGW_overlay：
// 6~8 位 base64-ish hash + 下划线 + 语义名。语义名稳定、hash 不稳定。
// 扫全部源码（已剥注释）—— 注释里举反例（「不要写 .VOzbGW_overlay」）是合法的
const hardcoded = [
  ...SRC_CODE.matchAll(/(^|[\s,>+~({])\.([A-Za-z0-9]{6,8})_([a-zA-Z][a-zA-Z0-9]*)/gm),
].map((m) => `.${m[2]}_${m[3]}`)
// 自有类名一律 dsh-bloom- 前缀（含连字符，不会命中上面的 hash 形态），
// 所以命中的必然是 DSH 内部类名。
const uniqHardcoded = [...new Set(hardcoded)]
uniqHardcoded.length === 0
  ? ok('无硬编码 DSH hash 类名（全部走 [class*="_语义名"]）')
  : bad(
      `硬编码了 ${uniqHardcoded.length} 个 DSH hash 类名：${uniqHardcoded.join(', ')}\n` +
        `    → hash 随 DSH 构建变化，升级后样式静默失效。改用 [class*="_语义名"]，\n` +
        `      需要收紧作用域时用 :has() 按 DOM 结构特征匹配。`,
    )

// 4.5 子串选择器的歧义：短名会连着长名一起命中 ──────────────────
//
// `[class*="_x"]` 是子串匹配：凡是类名里**含** "_x" 的元素都命中，包括
// 「_x 自己」和「以 _x 为前缀的另一个语义名」。给前者上表面属性，后者会跟着
// 一起上色；两者一叠加就是同一条半透明底色画两遍（≈22% 而不是 8%），
// 视觉上是一个硬边小条套在一个圆角块里。
//
// 这不是假想：2026-09-29 用户实拍「怎么这么丑」，两处都是它 ——
//   ① component.ts 的 [class*="_newSession"] 命中 hHd-Xa_newSession 按钮**和**
//      它自己的后代 _newSessionLabelMask / _newSessionContent（后者比前者宽
//      38px 且是直角）→ 侧栏「新会话」按钮里套出一个硬边小条。
//   ② glass.ts 的 [class*="_menu"] 命中 cubgiG_menuAnchor —— 那不是下拉面板，
//      是「标准模式」chip 的行内 wrapper → chip 变成直角实心黑盒，
//      比旁边的工作区 chip 重三倍。
//
// 为什么只钉死这一对、不做成「所有上表面属性的子串选择器都要加元素限定」：
// 那条规则会把 61 处既有规则全判失败（容器类 _sidebarCol / _tableScroll /
// _scrollBody 本来就该宽匹配），白名单会长到 60 行 —— 60 行的白名单没人维护，
// 闸门就退化成摆设。这里改成**按已知歧义对逐条立规矩**：DSH 的语义名是有限的，
// 撞上一次就登记一对，登记过的必须显式排除，多一个都要重新决策。
//
// 另一半防线（自叠检测，即①那种「同一条规则同时命中祖先和后代」）在
// scripts/visual-audit.browser.js 里跑 —— 那要真实 DOM，静态扫不出来。
const AMBIGUOUS_SUBSTRINGS = [
  {
    short: '_menu',
    long: '_menuAnchor',
    note: '下拉面板 vs 触发器按钮的行内 wrapper（标准模式 / 工作区 chip）',
  },
]
// 只看「给面上色」的规则：颜色/字号类误伤无关，背景/边框/阴影/模糊类才是本体
const SURFACE_DECL =
  /(^|;)\s*(background|background-color|border|border-top|border-right|border-bottom|border-left|box-shadow|backdrop-filter|-webkit-backdrop-filter)\s*:/
const ambiguousHits = []
for (const f of SRC.filter((x) => /\/css\//.test(x.path))) {
  // 剥块注释 + 转义反引号：注释里讨论选择器是合法的，不能算命中
  const css = f.code.replace(/\\\`/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
  const ruleRe = /([^{}]+)\{([^{}]*)\}/g
  let m
  while ((m = ruleRe.exec(css))) {
    const selector = m[1].trim()
    if (!SURFACE_DECL.test(m[2])) continue
    for (const pair of AMBIGUOUS_SUBSTRINGS) {
      if (!selector.includes(`[class*="${pair.short}"]`)) continue
      if (selector.includes(`:not([class*="${pair.long}"])`)) continue
      ambiguousHits.push(`${f.path.split('/').pop()}  [class*="${pair.short}"]  →  ${selector.replace(/\s+/g, ' ').slice(0, 90)}`)
    }
  }
}
ambiguousHits.length === 0
  ? ok(`子串选择器歧义已逐条排除（登记 ${AMBIGUOUS_SUBSTRINGS.length} 对：${AMBIGUOUS_SUBSTRINGS.map((p) => `${p.short} ⊃ ${p.long}`).join('、')}）`)
  : bad(
      `这些上表面属性的规则用了有歧义的子串选择器：\n` +
        ambiguousHits.map((h) => `      ${h}`).join('\n') +
        `\n    → [class*="${AMBIGUOUS_SUBSTRINGS[0].short}"] 会连 ${AMBIGUOUS_SUBSTRINGS[0].long} 一起命中` +
        `（${AMBIGUOUS_SUBSTRINGS[0].note}）。\n` +
        `      加 :not([class*="${AMBIGUOUS_SUBSTRINGS[0].long}"]) 收窄；确实要一起上色，\n` +
        `      就把这一对登记进 AMBIGUOUS_SUBSTRINGS 并写清理由 —— 别让它悄悄溜过去。`,
    )

// CSS 常量是模板字符串，注释里写反引号会**提前终止模板** —— tsc 报的是
// 「',' expected」这种毫不相干的语法错，定位很费时间（实测踩过）。
// ⚠️ 这条判据本身修过一次（2026-09-10）：原来先 `.replace(/`[\s\S]*$/, '')` 砍掉
// 第一个反引号之后的所有内容，于是**裸反引号正好把自己砍掉了** —— 注释里写
// 一个裸反引号，inner 在它之前就结束，检查恒过（实测假阴性，漏掉一次真 bug：
// COMPONENT_CSS 被提前终止后整个变成 `"前半段" > "后半段"` 的布尔表达式，
// tsc 不报错、门禁全绿、页面上组件 CSS 静默消失）。
// 现在改成：先去掉转义反引号 \`，模板起点之后应当**只剩收尾那一个**反引号。
const backtickBugs = []
for (const f of SRC.filter((x) => /\/css\//.test(x.path))) {
  const inner = f.code.replace(/\\`/g, '').replace(/^[\s\S]*?= `/, '')
  if ((inner.match(/`/g) || []).length !== 1) backtickBugs.push(f.path)
}
backtickBugs.length === 0
  ? ok('CSS 模板字符串内无裸反引号')
  : bad(`这些 CSS 模板里有裸反引号，会提前终止模板：${backtickBugs.join(', ')}`)

// ── 5. 范围边界（棘轮）─────────────────────────────────────────
console.log('\n范围边界')

// 定位（README「一句话」）：给 DSH 的「玻璃 + 莫兰迪」主题 = 配色 + 质感 + 切换器。
// 下面两份白名单是**棘轮**：只能减、不能加。想加新功能时先问一句
// 「它属于配色/质感/切换器吗」—— 不属于就该是独立插件，而不是塞进主题。
// 历史教训：0.4.0 加壁纸氛围层 → 0.5.0 全删；stats 卡撑了三个版本、展示的全是
// 硬编码假数据（它要读的 /bloom-stats.json 端点根本不存在），0.8.0 整块删除。
const ALLOWED_SUBCOMMANDS = []   // 空 —— 主题不提供任何 /bloom 子命令（stats 已于 2026-08-24 移除）
// 2026-11-04 扩到 4 个：ADAPTIVE_CSS 是「系统适配层」——
// 把宿主（DSH）已经做了的系统适配（降低透明度 / 增强对比度 / 强制颜色 /
// 鼠标焦点环 / 触屏行高）补齐到 Bloom 这边。它属于 README 定位里的「质感」，
// 不是新功能类别；拆成独立文件是因为它有 7 条媒体查询，跟玻璃层混在一起
// 会让 glass.ts 变成一个什么都装的大块。
const ALLOWED_CSS_BLOCKS = ['COMPONENT_CSS', 'GLASS_CSS', 'SWITCHER_CSS', 'ADAPTIVE_CSS', 'BACKGROUND_CSS', 'BUTTON_CSS', 'SURFACES_CSS']

// 用剥注释后的源码：说明「这里曾注册过 /bloom stats、为什么删掉」是合法且有价值的
const subcommands = [...SRC_CODE.matchAll(/\/bloom\s+([a-z][a-z0-9-]*)/g)].map((m) => m[1])
const strayCmds = [...new Set(subcommands)].filter((c) => !ALLOWED_SUBCOMMANDS.includes(c))
strayCmds.length === 0
  ? ok(`/bloom 子命令未越界（白名单：${ALLOWED_SUBCOMMANDS.join(', ')}）`)
  : bad(
      `/bloom 新增了白名单外的子命令：${strayCmds.join(', ')}\n` +
        `    → 主题插件只做配色/质感/切换器。确实要加，先改 ALLOWED_SUBCOMMANDS 并在\n` +
        `      README「一句话」里同步扩定位 —— 让范围扩张成为一次显式决策。`,
    )

const cssBlocks = [...SRC_ALL.matchAll(/^(?:export )?const ([A-Z][A-Z0-9_]*CSS) = `/gm)].map((m) => m[1])
const strayCss = cssBlocks.filter((c) => !ALLOWED_CSS_BLOCKS.includes(c))
// 扫到 0 个必然是这道闸门自己坏了（选择器与源码结构脱节），不能当成「通过」
cssBlocks.length === 0
  ? bad('没扫到任何顶层 CSS 常量 —— 这道闸门失效了，检查 readSrc/正则是否与当前源码结构脱节')
  : strayCss.length === 0
  ? ok(`顶层 CSS 常量未越界（${cssBlocks.length} 个，全在白名单内）`)
  : bad(
      `新增了白名单外的顶层 CSS 常量：${strayCss.join(', ')}\n` +
        `    → 同上：新视觉模块要么归入现有四块，要么显式扩 ALLOWED_CSS_BLOCKS。`,
    )

// !important 棘轮：只能减、不能加。
// 2026-09-10 一次性从 53 降到 23 —— 手法不是硬删，是把「压宿主」换成两条正路：
//   ① 宿主已经把这块暴露成 --dsw-* token 的（tokens.ts 已覆写 85 个），改 token；
//   ② 没暴露 token 的，给选择器加主题作用域 body[data-bloom-variant]（+0,1,1），
//      正常赢过宿主那些 (0,1,0) 的单类规则。
// 剩下的都是「宿主也在用 !important 或自带 animation」才不得不留：无障碍
// reduced-motion 兜底、入场动画压宿主动画、tab 字号保护、深潜渐变文字。
// 想加一条前先问：这块有没有对应的 --dsw-* token？加作用域够不够？
// component.ts 15 → 16（2026-10-02）：body 的实底必须用 !important —— 让 body 透明的那条
// 规则是桌面宿主运行时注入的（不在任何已发布的 DSH 包里），特异度压不过。理由见
// src/css/component.ts 的 §1 注释。
// adaptive.ts 的 18 处 !important（2026-11-04 新增，预算从 0 起）：
//   · 5 处是降级里的 backdrop-filter / background-color —— 宿主与 Bloom 自己的
//     毛玻璃规则都在同一批元素上，必须压住，否则降级形同虚设；
//   · 4 处是 prefers-contrast: more 里撤氛围渐变与加深发丝描边；
//   · 3 处是 forced-colors 里把自绘开关改成系统色关键字；
//   · 6 处是 @media print —— 打印样式必须压过一切屏幕样式（含其它 !important），
//     否则打印出来还是整页色块。这是打印样式表的标准做法，不是压宿主。
// 先试过去掉降级段里能省的 7 处 —— 测试仍全通过，所以最终只留这 18 处。
// component.ts 16 → 18（2026-11-16）：【动效】开关（#129/#131）需要一条独立的
// body[data-bloom-motion="off"] 降级规则。它必须和 @media (prefers-reduced-motion)
// 那条**分开成块**—— 若把选择器列表用逗号连在 @media 前，@media 会被当成选择器
// 的一部分，整个块连同无障碍降级一起被浏览器丢弃（实测 stylesheet 里少一个
// CSSMediaRule，【动效】开关按下去没反应）。两条块各自需要 animation/transition
// 两条 !important（对手是 837-855 那批带 !important 的入场动画，特异度低也压不住），
// 因此 +2。已确认无可删项：其它 16 处都注明了「宿主也在用 !important」的硬约束。
// component.ts 18 → 21（2026-12-05）：【动效】开关补漏 6 个常驻动画选择器（#146/#158）。
// 星点粒子（.dsh-bloom-sparkles > i，270 个各自一层合成层）、流星（b.s-met，双层
// drop-shadow 滤镜）、deep-dive-spectrum（动 background-position，重绘属性不走合成器）、
// text-shimmer 与 live-breathe 原本都不在开关列表里 —— 用户把【动效】关掉后它们照跑。
// animation/transition 各一条 !important（对手是 837-855 那批带 !important 的入场动画），
// 外加摘掉 filter / will-change 的两条：动画停了但滤镜和合成层还留着等于白关。
// glass.ts 4 → 5（2026-12-10）：模型选择弹窗压平宿主 surface 自带的白色 inset 高光带
// （rgba(255,255,255,.24/.12) 顶/左两道，暖暗色实拍是丑点）。对手是宿主 surface
// 运行时样式，特异度实测压不过，与 component.ts body 实底同型理由。
// adaptive.ts 18 → 20（2026-12-05）：新增用户可选的「关闭玻璃」档（#146/#158）。
// +2 是 ROOT_SOLID 的 background-image 与装饰层 display: none —— 与已有 18 处里
// 「降级里的 backdrop-filter」同一类理由：对手是 Bloom 自己的毛玻璃与背景层规则，
// 不压住则「关闭」形同虚设。solidSurfaces 本身复用，预算不重复计。
const IMPORTANT_BUDGET = { 'component.ts': 21, 'glass.ts': 5, 'background.ts': 3, 'switcher.ts': 1, 'adaptive.ts': 20, 'button.ts': 0, 'surfaces.ts': 0 }
const overBudget = []
for (const f of SRC.filter((x) => /\/css\//.test(x.path))) {
  const name = f.path.split('/').pop()
  const budget = IMPORTANT_BUDGET[name]
  if (budget === undefined) continue
  const n = (f.code.match(/!important;/g) || []).length
  if (n > budget) overBudget.push(`${name} ${n} > ${budget}`)
}
overBudget.length === 0
  ? ok(`!important 未超预算（${Object.values(IMPORTANT_BUDGET).reduce((a, b) => a + b, 0)} 处封顶）`)
  : bad(
      `!important 变多了：${overBudget.join(', ')}\n` +
        `    → 先试 --dsw-* token 覆写，再试 body[data-bloom-variant] 作用域；确实必要就连同理由一起调低预算表。`,
    )

// 打包体积预算（lib/client.js，按 UTF-8 字节与 gzip 字节双重封顶）
{
  const MAX_RAW_KB = 620
  const MAX_GZIP_KB = 180
  const clientPath = resolve(root, 'lib/client.js')
  if (existsSync(clientPath)) {
    const buf = readFileSync(clientPath)
    const rawKB = buf.length / 1024
    const gzipKB = gzipSync(buf).length / 1024
    const rawStr = rawKB.toFixed(1)
    const gzipStr = gzipKB.toFixed(1)
    if (rawKB <= MAX_RAW_KB && gzipKB <= MAX_GZIP_KB) {
      ok(`打包体积未超预算（lib/client.js ${rawStr} kB ≤ ${MAX_RAW_KB} kB，gzip ${gzipStr} kB ≤ ${MAX_GZIP_KB} kB）`)
    } else {
      bad(`lib/client.js 超出体积预算：raw ${rawStr} kB（上限 ${MAX_RAW_KB} kB），gzip ${gzipStr} kB（上限 ${MAX_GZIP_KB} kB）`)
    }
  }
}

// 截图脱敏闸门必须还在。
// 它防的是一次真实事故：v0.11.0 首版配图把侧栏里的真实项目清单和一整段对话
// 正文发到了公开 Release 页。脚本删了、或者自校验被摘掉（只剩改文本、不再抛错），
// 这道防线就只剩"记得手动检查一遍"——而那次恰恰是每处都想到了、漏了一处。
{
  const redactPath = resolve(root, 'scripts/redact-for-shot.js')
  const contributing = existsSync(resolve(root, 'CONTRIBUTING.md'))
    ? readFileSync(resolve(root, 'CONTRIBUTING.md'), 'utf8')
    : ''
  const problems = []
  if (!existsSync(redactPath)) {
    problems.push('scripts/redact-for-shot.js 不见了')
  } else {
    const code = readFileSync(redactPath, 'utf8')
    if (!/throw new Error\(/.test(code)) problems.push('脱敏脚本里没有 throw —— 自校验被摘了，它就从闸门退回成工具')
  }
  if (!contributing.includes('redact-for-shot.js')) problems.push('CONTRIBUTING 的发版流程没再引用脱敏脚本')
  problems.length === 0
    ? ok('截图脱敏闸门在位（脚本存在 + 自校验会抛错 + 流程有引用）')
    : bad(`截图脱敏闸门破了：${problems.join('；')}`)
}

// ── 6. 回归护栏（v0.34.0 复盘固化）────────────────────────────────
console.log('\n回归护栏')

// ① 宿主契约：pluginManager.updateBundle 必须显式传 3 个参数（#176）
{
  const calls = [...SRC_CODE.matchAll(/\.updateBundle(?:\?\.)?\(([^)]*)\)/g)]
  const badCalls = calls.filter((m) => {
    const args = m[1].split(',').map((s) => s.trim()).filter(Boolean)
    return args.length < 3
  })
  calls.length === 0
    ? bad('未扫到 updateBundle 调用 —— 检查正则是否与源码脱节')
    : badCalls.length === 0
    ? ok(`pluginManager.updateBundle 调用参数完整（${calls.length} 处，均 ≥ 3 参）`)
    : bad(`pluginManager.updateBundle 少传第 3 参数：${badCalls.map((m) => m[0]).join('；')}（#176）`)
}

// ② 装饰与后台行为可控性棘轮（#172/#174/#175/#179/#180/#183）
{
  const detailSrc = read('src/detail.ts')
  const requiredControls = [
    ['data-blur-range', '模糊强度滑块（#158）'],
    ["row('glass', tr('四季微景')", '四季微景选择，含关闭档（#174/#172）'],
    ["row('festival', tr('节日效果')", '节日效果选择，含关闭档'],
    ["row('clock', tr('时辰钟')", '时辰钟显示开关'],
    ['data-edge-glow="off"', '边缘光晕特效关闭档（#180/#172）'],
    ['data-text-tone="soft"', '暗色柔和字色档（#183）'],
    ['data-motion-power="plugged"', '仅插电启用动效档（#179）'],
    ['data-update-check="off"', '关闭自动更新检查档（#175）'],
  ]
  const missing = requiredControls.filter(([attr]) => !detailSrc.includes(attr))
  missing.length === 0
    ? ok(`用户细粒度退出开关齐全（${requiredControls.length}/${requiredControls.length}）`)
    : bad(`设置页缺失必需开关：${missing.map(([, label]) => label).join('、')}`)
}

// ③ 设置选项可见文字护栏（#155）：图标选项按钮必须带可见文字，不能退回纯 hover 图标
{
  const detailSrc = read('src/detail.ts')
  const choiceBtns = [...detailSrc.matchAll(/<button\b[^>]*class="dsh-bloom-icon-choice"[^>]*>[\s\S]*?<\/button>/g)]
  const unlabeled = choiceBtns.filter((m) => !m[0].includes('dsh-bloom-icon-choice__label'))
  choiceBtns.length === 0
    ? bad('未扫到 dsh-bloom-icon-choice 按钮 —— 检查源码结构')
    : unlabeled.length === 0
    ? ok(`设置选项按钮全部带可见文字（${choiceBtns.length} 个，无纯 hover 图标）`)
    : bad(`有 ${unlabeled.length} 个设置选项按钮缺少可见文字标签（#155）`)
}

// ④ 皮肤边界护栏（#184/#185）：客户端不挂载 Home Studio，宿主私有 storages/ 读取只减不增
{
  const clientCode = stripComments(read('src/client.ts'))
  const hasHomeStudioMount = /\binitHomeStudio\s*\(/.test(clientCode)
  const ALLOWED_LEGACY_STORAGES = ['storages/session_projcache.json', 'storages/dsh_llm_hub_usage.json']
  const storageReads = [...new Set([...SRC_CODE.matchAll(/storages\/[a-zA-Z0-9_.-]+/g)].map((m) => m[0]))]
  const strayStorages = storageReads.filter((s) => !ALLOWED_LEGACY_STORAGES.includes(s))
  const problems = []
  if (hasHomeStudioMount) problems.push('src/client.ts 重新挂载了 initHomeStudio（统计职责已迁至 dsh-llm-hub，#185）')
  if (existsSync(resolve(root, 'src/home-studio.ts'))) problems.push('死代码 src/home-studio.ts 不应回流')
  if (existsSync(resolve(root, 'src/share-capture.ts'))) problems.push('非皮肤录屏截屏模块 src/share-capture.ts 不应回流')
  if (existsSync(resolve(root, 'src/track.ts'))) problems.push('非皮肤遥测模块 src/track.ts 不应回流')
  if (strayStorages.length > 0) problems.push(`新增了白名单外的宿主私有 storages/ 直接读取：${strayStorages.join(', ')}（#184）`)
  const hostTypoHits = SRC
    .filter((f) => f.path !== 'src/teardown.ts' && f.path !== 'src/client.ts')
    .filter((f) => /data-bloom-font-scale|data-bloom-line-height|STORAGE_FONT_SCALE_KEY|STORAGE_LINE_HEIGHT_KEY/.test(stripComments(f.code)))
    .map((f) => f.path)
  if (hostTypoHits.length > 0) problems.push(`禁止皮肤重复配置宿主排版（字号/行高）：${hostTypoHits.join(', ')}`)
  problems.length === 0
    ? ok(`皮肤边界守住（无 Home Studio 与宿主排版侵入；历史 storages 棘轮 ${storageReads.length}/${ALLOWED_LEGACY_STORAGES.length}）`)
    : bad(problems.join('；'))
}

// ⑤ 设置页明暗隔离 & 前置依赖联动护栏
{
  const detailSrc = read('src/detail.ts')
  const settingsCss = read('src/css/settings.ts')
  const missing = []
  if (!detailSrc.includes('data-dark-only-row')) missing.push('detail.ts 缺少暗色专属标记 data-dark-only-row')
  if (!settingsCss.includes('body:not([data-ds-dark-theme]) .dsh-bloom-row[data-dark-only-row]')) missing.push('css/settings.ts 缺少浅色隐藏暗色项规则')
  if (!settingsCss.includes('body[data-bloom-glass="solid"] .dsh-bloom-row[data-blur-row]')) missing.push('css/settings.ts 缺少关闭玻璃隐藏模糊强度规则')
  if (!settingsCss.includes('body[data-bloom-motion="off"] .dsh-bloom-row[data-power-row]')) missing.push('css/settings.ts 缺少停用动效隐藏省电策略规则')
  missing.length === 0
    ? ok('设置页明暗隔离与前置开关联动规则齐全')
    : bad(missing.join('；'))
}

// ⑤b 新装饰组件双色模式可分辨性护栏（浅色不得遗漏暗色基准的覆盖）
{
  const sceneCss = read('src/css/season-scene.ts')
  const requiredLightOverrides = [
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-in',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-mid',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-out',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring ',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring-inner',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-major',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-minor',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label ',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label.is-active',
    'body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-sub',
    'body:not([data-ds-dark-theme]) .ss-flake',
    'body:not([data-ds-dark-theme]) .ss-firefly',
  ]
  const missing = requiredLightOverrides.filter((sel) => !sceneCss.includes(sel))
  missing.length === 0
    ? ok(`时辰表与季节微景双色覆盖齐全（${requiredLightOverrides.length}/${requiredLightOverrides.length}）`)
    : bad(`css/season-scene.ts 缺少浅色覆盖：${missing.join('、')}`)
}

// ⑥ MutationObserver 数量棘轮 + 单文件行数棘轮（防止性能劣化与新造上帝文件）
{
  const MAX_MUTATION_OBSERVERS = 3
  const moCount = SRC.reduce((acc, f) => {
    const matches = stripComments(f.code).match(/\bnew\s+(?:view\.)?MutationObserver\s*\(/g)
    return acc + (matches ? matches.length : 0)
  }, 0)
  moCount <= MAX_MUTATION_OBSERVERS
    ? ok(`MutationObserver 实例数未超棘轮（${moCount}/${MAX_MUTATION_OBSERVERS}，新增必须走 src/dom-observer.ts）`)
    : bad(`MutationObserver 实例数超限（${moCount} > ${MAX_MUTATION_OBSERVERS}），禁止散装新增，请复用 src/dom-observer.ts`)

  const LEGACY_LINE_BUDGET = {
    'src/css/switcher.ts': 1040,
    'src/css/component.ts': 1170,
    'src/switcher.ts': 835,
    'src/typing.ts': 890,
    'src/ripple.ts': 850,
  }
  const DEFAULT_MAX_LINES = 800
  const oversized = []
  for (const f of SRC) {
    const lines = f.code.split('\n').length
    const limit = LEGACY_LINE_BUDGET[f.path] ?? DEFAULT_MAX_LINES
    if (lines > limit) oversized.push(`${f.path}（${lines} > ${limit} 行）`)
  }
  oversized.length === 0
    ? ok(`单文件行数未超棘轮（新文件 ≤ ${DEFAULT_MAX_LINES} 行，历史大文件只减不增）`)
    : bad(`单文件行数超标：${oversized.join('、')}`)
}

// ── 结果 ───────────────────────────────────────────────────────
console.log()
if (failed) {
  console.log(`[31m${failed} 项未通过[0m\n`)
  process.exit(1)
}
console.log('[32m全部通过[0m\n')
