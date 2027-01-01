import assert from 'node:assert/strict'
import test from 'node:test'
import { Script } from 'node:vm'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const { outputFiles } = await build({
  stdin: { contents: `export * from './src/solar-festival.ts'`, resolveDir: fileURLToPath(new URL('..', import.meta.url)) },
  bundle: true,
  write: false,
  format: 'iife',
  globalName: 'solar',
  platform: 'browser',
})

const script = new Script(outputFiles[0].text)
const sandbox = { Intl, Date }
script.runInNewContext(sandbox)
const api = sandbox.solar

test('resolves Gregorian New Year and 24 solar terms accurately', () => {
  assert.equal(api.resolveCalendarMoment(new Date(2027, 0, 1)).festival, 'new_year')
  assert.equal(api.resolveCalendarMoment(new Date(2027, 0, 1)).badge?.label, '元旦')
  assert.equal(api.resolveSolarTerm(new Date(2027, 1, 4)), '立春')
  assert.equal(api.resolveSolarTerm(new Date(2027, 3, 5)), '清明')
  assert.equal(api.resolveCalendarMoment(new Date(2027, 3, 5)).festival, 'qingming')
  assert.equal(api.resolveSolarTerm(new Date(2027, 11, 22)), '冬至')
  assert.equal(api.resolveCalendarMoment(new Date(2027, 11, 22)).badge?.label, '冬至')
})

test('leap years shift solar terms only from March on', () => {
  assert.equal(api.resolveSolarTerm(new Date(2028, 0, 6)), '小寒')
  assert.equal(api.resolveSolarTerm(new Date(2028, 1, 4)), '立春')
  assert.equal(api.resolveSolarTerm(new Date(2028, 2, 20)), '春分')
  assert.equal(api.resolveSolarTerm(new Date(2028, 3, 4)), '清明')
  assert.equal(api.resolveFestival(new Date(2028, 3, 4)), 'qingming')
  assert.equal(api.resolveSolarTerm(new Date(2028, 11, 21)), '冬至')
})

test('resolves traditional Chinese lunar festivals via native Intl calendar', () => {
  // 2027 农历：除夕 2027-02-06，春节 2027-02-07，元宵 2027-02-21，端午 2027-06-09，七夕 2027-08-08，中秋 2027-09-15
  assert.equal(api.resolveFestival(new Date(2027, 1, 6)), 'chuxi')
  assert.equal(api.resolveFestival(new Date(2027, 1, 7)), 'spring_festival')
  assert.equal(api.resolveFestival(new Date(2027, 1, 21)), 'lantern')
  assert.equal(api.resolveFestival(new Date(2027, 5, 9)), 'dragon_boat')
  assert.equal(api.resolveFestival(new Date(2027, 7, 8)), 'qixi')
  assert.equal(api.resolveFestival(new Date(2027, 8, 15)), 'mid_autumn')
  // 普通日期返回 null
  assert.equal(api.resolveFestival(new Date(2027, 2, 18)), null)
})
