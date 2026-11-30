#!/usr/bin/env node
/**
 * readme-gate —— README 首屏门禁（v2）
 *
 * 真源：cs rule open_source_project_baseline 第 1 节「README 首屏」。
 * 模板：docs/templates/readme/（中英各一份，模板本身必须过本门禁，测试里锁着）。
 *
 * ## 为什么从 v1 改成 v2（2026-11-29，gitlab.com/webkubor/CortexOS#253）
 *
 * v1 把「金字塔」写成门禁：强制 style=for-the-badge、禁用 flat-square、首屏必须有
 * ✅/❌ 对比表、标题带 emoji。这套判据奖励堆料，却不要求截图——结果 37 个自有
 * 开源仓里 18 个首屏没有一张产品截图，而 README 写得好的项目（徽章 4 个、标题
 * 不带 emoji、紧跟一张真实截图）在 v1 下反而过不了。
 *
 * v2 只管「读者 10 秒内能不能看懂、看到」：
 *
 *   必须（不过就拦）
 *     1 标题    首屏有居中 h1，标题文字不以 emoji 开头
 *     2 定位    h1 之后有一段居中的一句话定位（纯文字，不是只有链接/徽章）
 *     3 徽章    1–6 个，且样式统一（不混用 flat / for-the-badge / flat-square…）
 *     4 截图    首屏有至少 1 张真实截图/GIF（不是徽章、不是标题里的 logo）
 *               无界面的库可声明 <!-- readme-gate: no-screenshot 理由 -->，理由必填
 *     5 图片    首屏引用的本地图片文件必须存在
 *     6 互链    存在另一种语言的 README 时，首屏必须链过去，对方也要链回来
 *   建议（只提示）
 *     · 首屏有一行链接（下载/安装 · 上手 · 许可证）
 *     · 定位不超过 120 字
 *
 * 「首屏」= 第一个 `## ` 二级标题之前的内容，最多 60 行。
 *
 * ## 用法
 *
 *   node readme-gate.mjs                 # 检查脚本所在包（scripts/ 的上一级），兼容 v1 的 prepublish 调用
 *   node readme-gate.mjs <仓目录>...      # 检查一个或多个仓
 *   node readme-gate.mjs --json <仓目录>... # 机器读
 *
 * 逃生舱：README_GATE=off 跳过（仅限明确不对外的内部包）。
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join, resolve, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

export const GATE_VERSION = 2
const HEAD_MAX_LINES = 60
const BADGE_MIN = 1
const BADGE_MAX = 6
const SLOGAN_MAX = 120

const README_ALTS = {
  zh: ['README.zh-CN.md', 'README_CN.md', 'README.zh.md', 'README_zh.md'],
  en: ['README.en.md', 'README.en-US.md', 'README_EN.md', 'README_en.md'],
}

// 标题开头的 emoji（含变体选择符、ZWJ 组合）
const LEADING_EMOJI = /^\s*(?:\p{Extended_Pictographic}|\p{Regional_Indicator})/u

/** 首屏：第一个 `## ` 之前，最多 HEAD_MAX_LINES 行 */
export function firstScreen(md) {
  const lines = md.split(/\r?\n/)
  const out = []
  let inFence = false
  for (const l of lines) {
    if (/^\s*```/.test(l)) inFence = !inFence
    if (!inFence && /^##\s/.test(l)) break
    out.push(l)
    if (out.length >= HEAD_MAX_LINES) break
  }
  return out.join('\n')
}

const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim()

/** 抽出首屏里所有图片：{src, alt, raw, isBadge, inH1, width} */
export function images(head) {
  const out = []
  const h1Blocks = [...head.matchAll(/<h1[\s\S]*?<\/h1>/gi)].map((m) => m[0])
  const inH1 = (raw) => h1Blocks.some((b) => b.includes(raw))
  for (const m of head.matchAll(/<img\b[^>]*>/gi)) {
    const raw = m[0]
    const src = (raw.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || ''
    const alt = (raw.match(/\balt=["']([^"']*)["']/i) || [])[1] || ''
    const width = Number((raw.match(/\bwidth=["']?(\d+)/i) || [])[1] || 0)
    out.push({ src, alt, raw, width, inH1: inH1(raw), isBadge: isBadge(src) })
  }
  for (const m of head.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    out.push({ src: m[2], alt: m[1], raw: m[0], width: 0, inH1: inH1(m[0]), isBadge: isBadge(m[2]) })
  }
  return out
}

export function isBadge(src) {
  return /img\.shields\.io|badgen\.net|badge\.fury\.io|\/badge\.svg|\/badges?\/|codecov\.io\/.*\/graph|deepwiki\.com\/badge/i.test(src)
}

/** 徽章样式：shields 的 style= 参数；GitHub Actions badge.svg 视为 flat（它就是 flat 样式） */
export function badgeStyle(src) {
  const m = src.match(/[?&]style=([\w-]+)/i)
  if (m) return m[1].toLowerCase()
  return 'flat'
}

const isLogoLike = (img) =>
  img.inH1 || (img.width > 0 && img.width <= 160) || /logo|mark|icon|favicon|avatar/i.test(img.src + ' ' + img.alt)

const isRemote = (src) => /^(https?:)?\/\//i.test(src) || src.startsWith('data:')

/** 检查一个仓目录，返回 {repo, ok, errors, notes, stats} */
export function checkRepo(dir) {
  const repo = resolve(dir)
  const errors = []
  const notes = []
  const readmePath = join(repo, 'README.md')
  if (!existsSync(readmePath)) {
    return { repo, ok: false, errors: ['找不到 README.md'], notes, stats: {} }
  }
  const md = readFileSync(readmePath, 'utf8')
  const head = firstScreen(md)

  // 1 标题
  const h1 = head.match(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/i)
  const mdH1 = head.match(/^#\s+(.+)$/m)
  const centeredWrap = (needle) => {
    const i = head.indexOf(needle)
    const before = head.slice(0, i)
    const open = (before.match(/<(div|p)\b[^>]*align=["']center["'][^>]*>/gi) || []).length
    const close = (before.match(/<\/(div|p)>/gi) || []).length
    return open > close
  }
  let titleText = ''
  if (h1) {
    titleText = stripTags(h1[2])
    const centered = /align=["']center["']/i.test(h1[1]) || centeredWrap(h1[0])
    if (!centered) errors.push('标题没有居中：写成 <h1 align="center"><img src="logo" width="36" height="36" alt=""> 项目名</h1>')
  } else if (mdH1) {
    titleText = mdH1[1].trim()
    if (!centeredWrap(mdH1[0])) errors.push('标题是 `# ` 写法且没有居中：改成 <h1 align="center">项目名</h1>')
  } else {
    errors.push('首屏没有 h1 标题')
  }
  if (!titleText && h1 && !/<img/i.test(h1[2])) errors.push('h1 标题是空的')
  if (titleText && LEADING_EMOJI.test(titleText)) {
    errors.push(`标题以 emoji 开头（「${titleText.slice(0, 20)}」）：logo 用图片放在标题里，别用 emoji 顶替`)
  }

  // 2 定位：h1 之后第一个居中段落，去掉标签后有文字，且不是一排链接
  const afterTitle = head.slice((h1 ? head.indexOf(h1[0]) + h1[0].length : mdH1 ? head.indexOf(mdH1[0]) + mdH1[0].length : 0))
  let slogan = ''
  for (const m of afterTitle.matchAll(/<p\b[^>]*align=["']center["'][^>]*>([\s\S]*?)<\/p>/gi)) {
    const inner = m[1]
    if (/<img\b/i.test(inner)) continue
    const text = stripTags(inner)
    const linkText = [...inner.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((x) => stripTags(x[1])).join('')
    const plain = text.replace(/[·|/\s]/g, '')
    const linkPlain = linkText.replace(/[·|/\s]/g, '')
    if (plain.length >= 4 && linkPlain.length < plain.length * 0.6) { slogan = text; break }
  }
  if (!slogan) {
    // 也接受标题后紧跟的 **粗体** 或 > 引用一句话（非居中写法会在标题检查里另报）
    const alt = afterTitle.split('\n').map((l) => l.trim()).find((l) => /^(\*\*.{4,}\*\*|>\s*[^\[].{4,})$/.test(l))
    if (alt) slogan = stripTags(alt.replace(/^>\s*|\*\*/g, ''))
  }
  if (!slogan) errors.push('标题下面没有一句话定位：加一段 <p align="center">做什么、给谁用的一句话</p>')
  else if ([...slogan].length > SLOGAN_MAX) notes.push(`一句话定位 ${[...slogan].length} 字，超过 ${SLOGAN_MAX}：压到一句`)

  // 3 徽章
  const imgs = images(head)
  const badges = imgs.filter((i) => i.isBadge)
  if (badges.length < BADGE_MIN) errors.push('首屏没有徽章：至少放 release / CI / license 里真实可点的 1 个')
  if (badges.length > BADGE_MAX) {
    errors.push(`首屏徽章 ${badges.length} 个，超过 ${BADGE_MAX}：只留读者会点的（release、CI、license、下载），stars/forks/语言这类删掉`)
  }
  const styles = [...new Set(badges.map((b) => badgeStyle(b.src)))]
  if (styles.length > 1) errors.push(`徽章样式混用（${styles.join(' / ')}）：统一成一种`)

  // 4 截图
  const shots = imgs.filter((i) => !i.isBadge && !isLogoLike(i))
  const optOut = md.match(/<!--\s*readme-gate:\s*no-screenshot\s*([^>]*?)\s*-->/i)
  if (!shots.length) {
    if (optOut && optOut[1].trim().length >= 4) notes.push(`已声明无截图：${optOut[1].trim()}`)
    else if (optOut) errors.push('声明了 no-screenshot 但没写理由')
    else errors.push('首屏没有产品截图：在徽章下面放一张真实界面截图或终端 GIF（无界面的库用 <!-- readme-gate: no-screenshot 理由 --> 声明）')
  }

  // 5 本地图片存在
  for (const i of imgs) {
    if (!i.src || isRemote(i.src)) continue
    const p = join(repo, decodeURI(i.src.split(/[?#]/)[0]))
    if (!existsSync(p)) errors.push(`首屏图片不存在：${i.src}`)
  }

  // 6 双语互链
  const here = basename(readmePath)
  // 按目录真实文件名匹配：macOS 默认不区分大小写，existsSync('README_en.md') 会命中 README_EN.md
  const entries = new Set(readdirSync(repo))
  const others = [...README_ALTS.zh, ...README_ALTS.en].filter((f) => entries.has(f))
  const enCount = README_ALTS.en.filter((f) => entries.has(f)).length
  const zhCount = README_ALTS.zh.filter((f) => entries.has(f)).length
  if (enCount > 1 || zhCount > 1) errors.push(`同一语言有多份 README（${others.join('、')}）：只留一份，其余删掉`)
  for (const other of others) {
    if (!head.includes(other)) errors.push(`有 ${other} 但首屏没有链过去：标题下加一行语言切换`)
    const otherHead = firstScreen(readFileSync(join(repo, other), 'utf8'))
    if (!otherHead.includes(here) && !/\]\(\.\/?\)|href=["']\.\/?["']/.test(otherHead)) {
      errors.push(`${other} 的首屏没有链回 ${here}`)
    }
  }

  // 建议：链接行
  const linkRow = head.split('\n').some((l) => (l.match(/<a\b|\]\(/g) || []).length >= 2 && /[·|]/.test(stripTags(l)) && !l.includes('shields.io'))
  if (!linkRow) notes.push('首屏没有链接行：加一行「下载 · 快速上手 · 许可证」')

  return {
    repo,
    ok: errors.length === 0,
    errors,
    notes,
    stats: { badges: badges.length, badgeStyles: styles, screenshots: shots.length, title: titleText, slogan },
  }
}

function main(argv) {
  if (String(process.env.README_GATE).toLowerCase() === 'off') {
    console.log('[readme-gate] README_GATE=off，跳过首屏检查')
    return 0
  }
  const json = argv.includes('--json')
  let dirs = argv.filter((a) => !a.startsWith('--'))
  if (!dirs.length) dirs = [dirname(dirname(fileURLToPath(import.meta.url)))]
  const results = dirs.map(checkRepo)
  if (json) {
    console.log(JSON.stringify({ gate: GATE_VERSION, results }, null, 2))
  } else {
    for (const r of results) {
      const name = dirs.length > 1 ? basename(r.repo) : r.repo
      if (r.ok) {
        console.log(`[readme-gate] ✓ ${name}（徽章 ${r.stats.badges ?? 0}，截图 ${r.stats.screenshots ?? 0}）`)
      } else {
        console.error(`[readme-gate] ✖ ${name}`)
        for (const e of r.errors) console.error(`    · ${e}`)
      }
      for (const n of r.notes) console.log(`    提示：${n}`)
    }
    const bad = results.filter((r) => !r.ok).length
    if (dirs.length > 1) console.log(`\n合计 ${results.length} 个：通过 ${results.length - bad}，不通过 ${bad}（gate v${GATE_VERSION}）`)
    if (bad) console.error('真源：cs rule open_source_project_baseline 第 1 节；模板：CortexOS/docs/templates/readme/')
  }
  return results.every((r) => r.ok) ? 0 : 1
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)))
}
