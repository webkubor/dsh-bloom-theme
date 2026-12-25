/** 取 DSH client-ui 包的源码并查类名，供 dsh-drift.mjs 使用。 */
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const REGISTRY = 'https://registry.npmjs.org'
const SCOPE = '@deepseek-ai/'
const PREFIX = `${SCOPE}dsh-client-ui`
const MIN_PACKAGES = 30

/** 缓存放用户目录，新检出和其他 worktree 直接复用；DSH_DRIFT_CACHE 可改位置。 */
export const defaultCacheRoot = (env = process.env) =>
  env.DSH_DRIFT_CACHE || join(env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'dsh-bloom-theme', 'dsh-drift')

/** 带超时和重试的下载；404 返回 null，其他失败抛错 —— 网络问题不能当成「没有这个包」。 */
async function download (url, fetchImpl) {
  let last
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetchImpl(url, { signal: AbortSignal.timeout(30_000) })
      if (res.status === 404) return null
      if (res.ok) return Buffer.from(await res.arrayBuffer())
      last = new Error(`HTTP ${res.status}`)
    } catch (e) { last = e }
  }
  throw new Error(`下载失败 ${url}：${last.message}`)
}

/** 限并发执行。有一个失败就不再取新任务，并等在途的都收尾再抛错，调用方才能安全清理目录。 */
async function eachLimited (items, limit, fn) {
  const queue = [...items]
  const results = await Promise.allSettled(Array.from({ length: limit }, async () => {
    try {
      while (queue.length) await fn(queue.shift())
    } catch (e) {
      queue.length = 0
      throw e
    }
  }))
  const failed = results.find((r) => r.status === 'rejected')
  if (failed) throw failed.reason
}

/** 返回该版本源码目录；缺了就并行下载，下完整了才改名落位，中断不会留下半份缓存。 */
export async function ensureSources (version, { root, offline = false, fetchImpl = fetch, concurrency = 12 }) {
  const dir = join(root, version)
  if (existsSync(join(dir, '.done'))) return dir
  if (offline) throw new Error(`缓存里没有 DSH ${version}（--offline）。先联网跑一次。`)

  // 别用 `npm search`：默认只返回 20 条，漏掉的包会让语义名全被误判成漂移。
  const list = await download(`${REGISTRY}/-/v1/search?text=${PREFIX}&size=250`, fetchImpl)
  const names = JSON.parse(list ?? '{"objects":[]}').objects.map((o) => o.package.name).filter((n) => n.startsWith(PREFIX))
  if (names.length < MIN_PACKAGES) throw new Error(`只拿到 ${names.length} 个 client-ui 包，明显偏少，拒绝据此判漂移`)

  mkdirSync(root, { recursive: true })
  const tmp = mkdtempSync(join(root, `.${version}-`))
  try {
    let count = 0
    await eachLimited(names, concurrency, async (name) => {
      const short = name.slice(SCOPE.length)
      const tgz = await download(`${REGISTRY}/${name}/-/${short}-${version}.tgz`, fetchImpl)
      if (!tgz) return // 该包没有这个版本，正常
      const sub = join(tmp, short)
      mkdirSync(sub)
      writeFileSync(join(sub, 'package.tgz'), tgz)
      await run('tar', ['xzf', 'package.tgz'], { cwd: sub })
      rmSync(join(sub, 'package.tgz'))
      count++
    })
    if (count < MIN_PACKAGES) throw new Error(`DSH ${version} 只下到 ${count} 个包，版本号写对了吗？`)
    writeFileSync(join(tmp, '.done'), `${new Date().toISOString()}\n`)
    if (!existsSync(join(dir, '.done'))) {
      rmSync(dir, { recursive: true, force: true })
      renameSync(tmp, dir)
    }
    return dir
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}

/** 宿主实际会用到的类名来源：各包的 client.js，以及 lib 里的 *.module.css。 */
export function readSources (dir) {
  const js = [], css = []
  const walk = (d, inLib) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name)
      if (e.isDirectory()) walk(p, inLib || e.name === 'lib')
      else if (e.name === 'client.js') js.push(readFileSync(p, 'utf8'))
      else if (inLib && e.name.endsWith('.module.css')) css.push(readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''))
    }
  }
  walk(dir, false)
  return { js: js.join('\n'), css: css.join('\n') }
}

/** client.js 里是编译后的 `hash_name`；module.css 里是源码名 `.name`，编译后才带 `_`。 */
export const definesClass = ({ js, css }, name) =>
  js.includes(`_${name}`) || new RegExp(`\\.(?:[\\w-]*_)?${name}`).test(css)
