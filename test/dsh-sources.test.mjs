import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defaultCacheRoot, definesClass, ensureSources, readSources } from '../scripts/dsh-sources.mjs'

const names = Array.from({ length: 40 }, (_, i) => `@deepseek-ai/dsh-client-ui-p${i}`)

function fixture (t) {
  const root = mkdtempSync(join(tmpdir(), 'bloom-drift-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'in/package/lib/view'), { recursive: true })
  mkdirSync(join(root, 'in/package/src'), { recursive: true })
  writeFileSync(join(root, 'in/package/lib/client.js'), 'var s={"root":"aB3xYz_rootPane"}')
  writeFileSync(join(root, 'in/package/lib/view/Card.module.css'), '/* .commented {} */ .cardShell:hover { color: red }')
  writeFileSync(join(root, 'in/package/src/Old.module.css'), '.unshipped {}')
  execFileSync('tar', ['czf', join(root, 'p.tgz'), '-C', join(root, 'in'), 'package'])
  const tgz = readFileSync(join(root, 'p.tgz'))
  const state = { active: 0, peak: 0, fail: '' }
  const fetchImpl = async (url) => {
    if (url.includes('/-/v1/search')) return Response.json({ objects: names.map((name) => ({ package: { name } })) })
    state.active++
    state.peak = Math.max(state.peak, state.active)
    await new Promise((r) => setTimeout(r, 5))
    state.active--
    if (state.fail && url.includes(state.fail)) return new Response('', { status: 503 })
    return url.includes('-p39-') ? new Response('', { status: 404 }) : new Response(tgz)
  }
  return { cache: join(root, 'cache'), fetchImpl, state }
}

test('并行下载、跳过没有该版本的包，第二次直接用缓存', async (t) => {
  const { cache, fetchImpl, state } = fixture(t)
  const dir = await ensureSources('1.0.0-alpha.1', { root: cache, fetchImpl })
  assert.ok(state.peak > 1 && state.peak <= 12, `并发 ${state.peak}`)
  assert.ok(!existsSync(join(dir, 'dsh-client-ui-p39')))
  assert.equal(await ensureSources('1.0.0-alpha.1', { root: cache, offline: true }), dir)
})

test('client.js 与 lib 里的 module.css 都算数，注释和没发布的源码不算', async (t) => {
  const { cache, fetchImpl } = fixture(t)
  const sources = readSources(await ensureSources('1.0.0', { root: cache, fetchImpl }))
  for (const name of ['root', 'rootPane', 'card', 'cardShell']) assert.ok(definesClass(sources, name), name)
  for (const name of ['commented', 'unshipped', 'missing']) assert.ok(!definesClass(sources, name), name)
})

test('服务器出错要报错，不能当成没有这个包，也不留半份缓存', async (t) => {
  const { cache, fetchImpl, state } = fixture(t)
  state.fail = '-p7-'
  await assert.rejects(ensureSources('1.0.0', { root: cache, fetchImpl }), /HTTP 503/)
  assert.deepEqual(readdirSync(cache), [])
})

test('缓存默认放用户目录，可用环境变量改', () => {
  assert.equal(defaultCacheRoot({ DSH_DRIFT_CACHE: '/x' }), '/x')
  assert.equal(defaultCacheRoot({ XDG_CACHE_HOME: '/c' }), '/c/dsh-bloom-theme/dsh-drift')
})
