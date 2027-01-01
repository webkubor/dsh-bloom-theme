import test from 'node:test'
import assert from 'node:assert/strict'
import { awaitingRelease, classifyIssues, nonChineseEntries, nonChineseUserCommits } from '../scripts/preflight-rules.mjs'

const issue = (number, labels = [], comments = []) =>
  ({ number, title: `t${number}`, labels: labels.map((name) => ({ name })), comments: comments.map((body) => ({ body })) })
const ids = (list) => list.map((i) => i.number)

test('开放 Issue 默认拦发版，只放行需求、提问和等复测的', () => {
  const r = classifyIssues([
    issue(1), issue(2, ['bug']), issue(3, ['ci']), issue(4, ['enhancement']), issue(5, ['question']),
    issue(6, ['bug', 'awaiting-feedback']), issue(7, ['bug', 'enhancement']),
  ])
  assert.deepEqual(ids(r.blocking), [1, 2, 3, 7])
  assert.deepEqual(ids(r.waiting), [6])
  assert.deepEqual(ids(r.ideas), [4, 5])
})

test('已在 main 的回复会提醒发版后关闭', () => {
  assert.deepEqual(ids(awaitingRelease([issue(1, [], ['修复已在 main']), issue(2, [], ['谢谢'])])), [1])
})

test('只拦面向用户的英文提交标题', () => {
  const log = ['a1 fix(ui): repair header', 'a2 fix(ui): 修复顶栏', 'a3 chore: bump', 'a4 fix(ci): speed up', 'a5 feat!: drop old host'].join('\n')
  assert.deepEqual(nonChineseUserCommits(log).map((l) => l.slice(0, 2)), ['a1', 'a5'])
  assert.deepEqual(nonChineseUserCommits(''), [])
})

test('更新说明里的英文条目会被挑出来', () => {
  const section = ['### 缺陷修复', '', '* 修复顶栏 ([a1](https://x))', '* **ui:** repair header ([a2](https://x))'].join('\n')
  assert.deepEqual(nonChineseEntries(section), ['* **ui:** repair header ([a2](https://x))'])
  assert.deepEqual(nonChineseEntries(''), [])
})
