import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const src = new URL('../src/', import.meta.url)
const read = (f) => readFileSync(new URL(f, src), 'utf8')

test('界面里每句中文都有英文译文（漏翻会在英文界面露出中文）', () => {
  const keys = new Set([...read('lang-dicts.ts').matchAll(/^\s*("(?:[^"\\]|\\.)*"):/gm)].map((m) => JSON.parse(m[1])))
  const used = new Set()
  for (const f of readdirSync(src, { recursive: true })) {
    if (!f.endsWith('.ts') || f.startsWith('lang')) continue
    const code = read(f).replace(/\/\*[\s\S]*?\*\//g, '')
    for (const m of code.matchAll(/\btr\(\s*'((?:[^'\\]|\\.)*)'/g)) used.add(m[1])
    for (const m of code.matchAll(/\btr`([^`]*)`/g)) { let i = 0; used.add(m[1].replace(/\$\{[^}]*\}/g, () => `{${i++}}`)) }
  }
  assert.ok(used.size > 100, `只扫到 ${used.size} 句，扫描规则可能失效了`)
  assert.deepEqual([...used].filter((k) => /[\u4e00-\u9fff]/.test(k) && !keys.has(k)), [])
})
