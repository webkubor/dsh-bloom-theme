/**
 * 发版规则的纯判断部分（preflight 调用，单测覆盖）。
 *
 * owner 2026-12-25：每个新版本都必须先把已发现的问题全部修完才能发布。
 * 所以开放 Issue 默认全部拦发版，只有两类放行，并且都会在输出里逐条列出：
 *   · enhancement / question：新需求和提问，不是问题
 *   · awaiting-feedback：修复已经发布，在等提单人复测
 */
export const NOT_A_PROBLEM = ['enhancement', 'question']
export const AWAITING = 'awaiting-feedback'

export function classifyIssues(issues) {
  const blocking = [], waiting = [], ideas = []
  for (const issue of issues) {
    const labels = issue.labels.map((l) => l.name)
    if (labels.includes(AWAITING)) waiting.push(issue)
    else if (labels.includes('bug') || !labels.some((l) => NOT_A_PROBLEM.includes(l))) blocking.push(issue)
    else ideas.push(issue)
  }
  return { blocking, waiting, ideas }
}

/** 开放 Issue 里已经回复过「已在 main」、发版后要回头关闭的。 */
export const awaitingRelease = (issues) =>
  issues.filter((i) => i.comments.some((c) => c.body.includes('已在 main')))

/** 面向用户却没用中文写标题的提交（输入是 git log --oneline）。 */
export const nonChineseUserCommits = (log) =>
  log.split('\n')
    .filter((line) => /^[0-9a-f]+\s+(?:feat|fix|perf)(?:\([^)]*\))?!?:/i.test(line))
    .filter((line) => !/^[0-9a-f]+\s+(?:feat|fix|perf)\((?:release|ci|docs|test|chore)\)!?:/i.test(line))
    .filter((line) => !/[\u4e00-\u9fff]/.test(line))

/** 这一版更新说明里没写成中文的条目（输入是 CHANGELOG 里该版本那一节）。 */
export const nonChineseEntries = (section) =>
  section.split('\n').filter((line) => /^\* /.test(line) && !/[\u4e00-\u9fff]/.test(line))
