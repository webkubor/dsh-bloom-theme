/**
 * 从 CHANGELOG.md 抽出某一版的更新点，供设置面板「本版更新」和发版门禁共用。
 *
 * 小节标题由 release-please-config.json 的 changelog-sections 决定（现在是中文），
 * 所以类型先按那份配置认，再用关键词兜住历史标题和英文标题。
 * 2026-12 标题改成中文后，旧实现只认英文 feature / fix，0.35.0 与 0.35.2 的面板都是空的。
 */
const KEYWORDS = [
  ['revert', /revert|回退|回滚/i],
  ['fix', /fix|修复/i],
  ['feat', /feature|新增|新功能|特性/i],
  ['perf', /perf|性能|优化/i],
]
const VISIBLE = new Set(KEYWORDS.map(([kind]) => kind))

/** release-please 配置里会写进 CHANGELOG 的小节：{ type, section } */
export const visibleSections = (config) =>
  Object.values(config?.packages ?? {}).flatMap((p) => p['changelog-sections'] ?? [])
    .filter((s) => s.section && !s.hidden)

/** 小节标题 → 更新类型；不面向用户的小节（文档、CI 等）返回空串。 */
export function sectionKind(title, sections = []) {
  const configured = sections.find((s) => s.section.trim() === title.trim())
  if (configured && VISIBLE.has(configured.type)) return configured.type
  return KEYWORDS.find(([, re]) => re.test(title))?.[0] ?? ''
}

/** 当前版本那一节；找不到返回 null。Windows 检出的 CRLF 先统一成 LF。 */
export function versionSection(source, version) {
  const md = source.replace(/\r\n?/g, '\n')
  const head = md.match(/^## \[?(\d+\.\d+\.\d+(?:-[\w.]+)?)\]?.*$/m)
  if (!head || head[1] !== version) return null
  const rest = md.slice(head.index + head[0].length)
  const next = rest.search(/^## /m)
  return next < 0 ? rest : rest.slice(0, next)
}

export function extractChangelog(source, version, sections = []) {
  const section = versionSection(source, version)
  if (section === null) return { version, items: [] }
  const items = []
  let kind = ''
  for (const line of section.split('\n')) {
    const h = line.match(/^### (.+)$/)
    if (h) { kind = sectionKind(h[1], sections); continue }
    const b = line.match(/^\* (?:\*\*[^*]+:\*\* )?(.+?)(?: \(\[[0-9a-f]{7}\]\(.*)?$/)
    if (b && kind) items.push({ kind, text: b[1].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim() })
  }
  return { version, items: items.slice(0, 8) }
}

/** 更新条目是否都已打进产物（打包器会按内容选引号，两种写法都认）。 */
export const bundled = (code, items) =>
  items.every(({ text }) => code.includes(text) || code.includes(JSON.stringify(text)))
