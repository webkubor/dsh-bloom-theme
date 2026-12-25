import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { bundled, extractChangelog, sectionKind, visibleSections } from '../scripts/changelog-lib.mjs'

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const sections = visibleSections(JSON.parse(read('release-please-config.json')))
const changelog = read('CHANGELOG.md')

test('发版配置里每个可见小节都认得出，且类型与配置一致', () => {
  assert.ok(sections.length >= 4)
  for (const s of sections) {
    assert.equal(sectionKind(s.section, sections), s.type, s.section)
    assert.equal(sectionKind(s.section), s.type, `不靠配置也要认得出：${s.section}`)
  }
})

test('历史标题与英文标题继续可用，不面向用户的小节不展示', () => {
  for (const [title, kind] of [
    ['✨ Features', 'feat'], ['✨ 新功能', 'feat'], ['新增', 'feat'], ['🐛 Bug Fixes', 'fix'], ['🩹 Fixes', 'fix'],
    ['修复', 'fix'], ['🚀 Performance', 'perf'], ['⏪ Reverts', 'revert'],
    ['📝 Documentation', ''], ['🛠️ CI / Build', ''], ['🧱 重构', ''],
  ]) assert.equal(sectionKind(title, sections), kind, title)
})

test('0.35.0、0.35.1、0.35.2 的真实更新说明都能取出', () => {
  // 只看目标版本那一节：把它前面的版本裁掉，等价于当时的 CHANGELOG
  const at = (v) => extractChangelog(changelog.slice(changelog.indexOf(`## [${v}]`)), v, sections).items
  assert.deepEqual(at('0.35.2'), [{ kind: 'fix', text: '修复浮动玻璃顶栏被聊天区盖住、按钮点不到 (#193)' }])
  assert.equal(at('0.35.1')[0].kind, 'perf')
  assert.equal(at('0.35.0')[0].kind, 'feat')
})

test('多个小节、Windows 换行都不丢条目，也不串到上一版', () => {
  const md = ['## [1.2.0](x) (2026-01-01)', '', '### ✨ 新增特性', '', '* **a:** 甲 ([abcdef1](u))', '', '### 🐛 缺陷修复', '', '* 乙 ([#9](u)) ([abcdef2](u)), closes [#8](u)', '', '### ⏪ 回退', '', '* 丙 ([abcdef3](u))', '', '## [1.1.0](x)', '', '### 🐛 缺陷修复', '', '* 旧的 ([abcdef4](u))', ''].join('\n')
  const want = [{ kind: 'feat', text: '甲' }, { kind: 'fix', text: '乙 (#9)' }, { kind: 'revert', text: '丙' }]
  assert.deepEqual(extractChangelog(md, '1.2.0', sections).items, want)
  assert.deepEqual(extractChangelog(md.replace(/\n/g, '\r\n'), '1.2.0', sections).items, want)
  assert.deepEqual(extractChangelog(md, '1.1.0', sections).items, [], '顶部不是本版时不能拿旧版冒充')
})

test('当前版本的更新说明非空，并且已经打进产物', () => {
  const { version } = JSON.parse(read('package.json'))
  const { items } = extractChangelog(changelog, version, sections)
  assert.ok(items.length > 0, `CHANGELOG 里认不出 ${version} 的条目，面板「本版更新」会是空的`)
  assert.ok(bundled(read('lib/client.js'), items), '产物里的更新说明过期了，先 npm run build')
  assert.ok(!bundled('', items))
})
