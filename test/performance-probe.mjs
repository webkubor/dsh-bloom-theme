// Manual, deterministic browser workload: node test/performance-probe.mjs [report.json]
// Synthetic DOM and CDP main-thread metrics; this does not measure GPU frame rate.
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { writeFile } from 'node:fs/promises'
const { outputFiles } = await build({ stdin: { resolveDir: fileURLToPath(new URL('..', import.meta.url)), contents: `
import './test/slot-fixture.mjs'; import './src/client.ts';
const services = { slots: window.fixtureSlots, locale: window.fixtureLocale }, disposers = [];
const ctx = { ...services, effect(fn) { const d = fn(); if (typeof d === 'function') disposers.push(d); return d },
  inject(names, cb) { if (names.every(n => services[n])) return cb(ctx) }, on() { return () => {} }, off() {}, emit() {} };
window.__ModuleLoader__._module.apply(ctx);
window.disposeBloom = () => { window.disposeFixtureSlots(); while (disposers.length) disposers.pop()() };
` }, bundle: true, write: false, format: 'iife', platform: 'browser' })
const browser = await chromium.launch({ args: ['--no-sandbox'] })
const results = []
try {
  for (const mode of ['default', 'motion-off', 'blur-off', 'disposed']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.route('**/*', route => route.request().url() === 'https://bloom.test/'
      ? route.fulfill({ contentType: 'text/html', body: `<!doctype html><style>*{box-sizing:border-box}body{margin:0}header{display:flex;height:48px}.title{flex:1}main{height:800px;overflow:auto}</style><header><span class="title">Synthetic conversation</span><div data-fixture-header></div><button>Log</button></header><aside id="clock">0</aside><main id="conversation"></main>` })
      : route.fulfill({ status: 404, body: '' }))
    await page.goto('https://bloom.test/')
    await page.evaluate(() => {
      const dict = {}; window.fixtureLocale = { active:'en', register(ns,d) {dict[ns]=d;return () => {}}, bind(ns) {return key => dict[ns]?.en?.[key] ?? key}, subscribe() {return () => {}} }
      document.getElementById('conversation').innerHTML = Array.from({length:3000}, (_,i) => `<p>Message ${i} — a synthetic history paragraph with enough text to expose whole-document traversal.</p>`).join('')
      const stats = window.__stats = { rect:0, dialogs:0, fullWalk:0, visited:0 }
      const rect = Element.prototype.getBoundingClientRect
      Element.prototype.getBoundingClientRect = function(...args) { if(this.matches('.dsh-bloom-trigger,[data-bloom-slot="switcher"]')) stats.rect++; return rect.apply(this,args) }
      const query = Document.prototype.querySelectorAll
      Document.prototype.querySelectorAll = function(s) { if(s.startsWith('dialog[open]')) stats.dialogs++; return query.call(this,s) }
      const tree = Document.prototype.createTreeWalker
      Document.prototype.createTreeWalker = function(root,...args) { if(root===this.body) stats.fullWalk++; return tree.call(this,root,...args) }
      const next = TreeWalker.prototype.nextNode
      TreeWalker.prototype.nextNode = function() {const r=next.call(this);if(r) stats.visited++;return r}
    })
    await page.addScriptTag({ content: outputFiles[0].text })
    await page.waitForSelector('.dsh-bloom-trigger')
    await page.evaluate(mode => {
      if(mode==='motion-off') {localStorage.setItem('dsh-bloom-motion','off');document.body.dataset.bloomMotion='off'}
      if(mode==='blur-off') {const s=document.createElement('style');s.textContent='*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';document.head.append(s)}
      if(mode==='disposed') window.disposeBloom()
    }, mode)
    await page.waitForTimeout(400)
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Performance.enable')
    for (const workload of ['idle', 'outside-chat-mutations', 'stream']) {
      await page.evaluate(workload => {
        Object.keys(window.__stats).forEach(k => window.__stats[k]=0)
        if(workload!=='idle') window.__timer=setInterval(() => {
          const node=document.getElementById(workload==='stream'?'conversation':'clock')
          if(workload==='stream') node.lastElementChild.firstChild.appendData(' token')
          else node.firstChild.data=String(Date.now())
        },80)
      }, workload)
      const before = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name,x.value]))
      await page.waitForTimeout(2400)
      const after = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name,x.value]))
      const stats = await page.evaluate(() => {clearInterval(window.__timer);return {...window.__stats}})
      results.push({mode,workload,seconds:2.4,...stats,...Object.fromEntries(['TaskDuration','ScriptDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'].map(k=>[k,Math.round((after[k]-before[k])*100000)/100000]))})
    }
    await page.close()
  }
} finally { await browser.close() }
const json=JSON.stringify({browser:'Chromium headless',paragraphs:3000,results},null,2)
if(process.argv[2]) await writeFile(process.argv[2],json+'\n')
console.log(json)
