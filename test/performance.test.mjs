import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
const { outputFiles } = await build({ stdin: { resolveDir: fileURLToPath(new URL('..', import.meta.url)), contents: `
import { applyMotion, readMotion, watchThinkTags } from './src/dom.ts';
import { applyVariant } from './src/switcher.ts';
import { buildDetailEl } from './src/settings.ts';
import { watchSwitcherLayout } from './src/switcher-layout.ts';
window.api = { applyMotion, readMotion, applyVariant, buildDetailEl, watchThinkTags, watchSwitcherLayout };
` }, bundle: true, write: false, format: 'iife', platform: 'browser' })
const browser = await chromium.launch({ executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined, args: ['--no-sandbox'] })
test.after(() => browser.close())
async function setup(t, options = {}) {
  const page = await browser.newPage(options)
  t.after(() => page.close())
  await page.route('**/*', r => r.fulfill({contentType:'text/html',body:'<!doctype html><body><main></main></body>'}))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({content:outputFiles[0].text})
  return page
}

test('motion off applies without storage and skips full-page snapshots', async t => {
  const page = await setup(t)
  const result = await page.evaluate(() => {
    let snapshots = 0
    document.startViewTransition = () => { snapshots++; throw Error('unexpected snapshot') }
    Object.defineProperty(window, 'localStorage', {get() {throw new DOMException('blocked','SecurityError')}})
    window.api.applyMotion(false)
    window.api.applyVariant('petal')
    return {snapshots,motion:document.body.dataset.bloomMotion,variant:document.body.dataset.bloomVariant}
  })
  assert.deepEqual(result,{snapshots:0,motion:'off',variant:'petal'})
})

for (const storageMode of ['blocked', 'read-only']) {
  test(`motion choice survives settings rebuild when storage is ${storageMode}`, async t => {
    const page = await setup(t)
    const result = await page.evaluate(mode => {
      if (mode === 'blocked') {
        Object.defineProperty(window, 'localStorage', {get() {throw new DOMException('blocked','SecurityError')}})
      } else {
        localStorage.setItem('dsh-bloom-motion', 'off')
        Storage.prototype.setItem = Storage.prototype.removeItem = () => {throw new DOMException('full','QuotaExceededError')}
      }
      const states = []
      for (const enabled of [true, false, true]) {
        const panel = window.api.buildDetailEl()
        document.body.append(panel)
        panel.querySelector(`[data-motion="${enabled ? 'on' : 'off'}"]`).click()
        panel.remove()
        const reopened = window.api.buildDetailEl()
        states.push({enabled: window.api.readMotion(), selected: reopened.querySelector(`[data-motion="${enabled ? 'on' : 'off'}"]`).getAttribute('aria-checked'), live: document.body.dataset.bloomMotion !== 'off'})
      }
      return states
    }, storageMode)
    assert.deepEqual(result, [true,false,true].map(enabled => ({enabled,selected:'true',live:enabled})))
  })
}

test('system reduced motion also skips full-page snapshots', async t => {
  const page = await setup(t)
  await page.emulateMedia({reducedMotion:'reduce'})
  const result = await page.evaluate(() => {
    document.startViewTransition = () => {throw Error('unexpected snapshot')}
    window.api.applyVariant('mist')
    return document.body.dataset.bloomVariant
  })
  assert.equal(result,'mist')
})

test('stream updates visit changed text without walking conversation history', async t => {
  const page = await setup(t)
  await page.evaluate(() => {
    document.querySelector('main').innerHTML=Array.from({length:3000},()=>'<p>Old message</p>').join('')
    window.api.watchThinkTags()
    window.walks=0; window.visited=0
    const tree=document.createTreeWalker.bind(document), next=TreeWalker.prototype.nextNode
    document.createTreeWalker=(...args)=>{if(args[0]===document.body) window.walks++;return tree(...args)}
    TreeWalker.prototype.nextNode=function(){const r=next.call(this);if(r) window.visited++;return r}
    document.querySelector('main').lastElementChild.firstChild.appendData(' streamed token')
  })
  await page.waitForTimeout(400)
  assert.deepEqual(await page.evaluate(()=>({walks:window.walks,visited:window.visited})),{walks:0,visited:0})
  await page.evaluate(()=>window.__dshBloomThinkOff__())
})

test('incremental think tags pair across separate streaming batches', async t => {
  const page = await setup(t)
  await page.evaluate(()=>{window.api.watchThinkTags();document.querySelector('main').innerHTML='<p>&lt;think&gt;</p><p id="reason">reasoning</p>'})
  await page.waitForFunction(()=>document.querySelector('[data-bloom-think="open"]'))
  await page.evaluate(()=>document.querySelector('main').insertAdjacentHTML('beforeend','<p id="stream-reason">more reasoning</p>'))
  await page.waitForFunction(()=>document.querySelector('#stream-reason').hasAttribute('data-bloom-think-body'))
  await page.evaluate(()=>document.querySelector('main').insertAdjacentHTML('beforeend','<p id="close">&lt;/think</p>'))
  await page.waitForTimeout(350)
  await page.evaluate(()=>document.querySelector('#close').firstChild.appendData('>'))
  await page.waitForFunction(()=>document.querySelector('[data-bloom-think="close"]'))
  assert.equal(await page.locator('#reason').getAttribute('data-bloom-think-body'),'true')
  await page.evaluate(()=>window.__dshBloomThinkOff__())
})

test('responsive CSS modal visibility updates after viewport changes', async t => {
  const page = await setup(t)
  await page.setViewportSize({width:1000,height:700})
  await page.evaluate(()=>{
    document.body.innerHTML='<style>@media(max-width:800px){[role="dialog"]{display:none}}</style><span id="anchor" style="display:inline-block;width:80px;height:24px"></span><div id="overlay"><button id="trigger">Bloom</button></div><div role="dialog" aria-modal="true">Settings</div>'
    window.stop=window.api.watchSwitcherLayout(document.querySelector('#overlay'),document.querySelector('#anchor'),document.querySelector('#trigger'),covered=>{window.covered=covered})
  })
  await page.waitForFunction(()=>window.covered===true)
  await page.setViewportSize({width:700,height:700})
  await page.waitForFunction(()=>window.covered===false)
  await page.setViewportSize({width:1000,height:700})
  await page.waitForFunction(()=>window.covered===true)
  await page.evaluate(()=>window.stop())
})

for (const deviceScaleFactor of [1, 1.25, 1.5, 2]) {
  test(`animated anchor moves settle and then sleep at ${deviceScaleFactor}x scale`, async t => {
    const page = await setup(t, { deviceScaleFactor })
    await page.evaluate(() => {
      document.documentElement.dataset.platform = 'win32'
      document.body.innerHTML = '<div id="frame" style="width:max-content;transition:transform 250ms linear"><span id="anchor" style="display:inline-block;width:80px;height:24px"></span></div><div id="overlay"><button id="trigger">Bloom</button></div>'
      window.updates = 0
      window.stop = window.api.watchSwitcherLayout(document.querySelector('#overlay'), document.querySelector('#anchor'), document.querySelector('#trigger'), () => {
        window.updates++
        window.lastUpdate = performance.now()
        window.anchorLeft = document.querySelector('#anchor').getBoundingClientRect().left
      })
    })
    await page.waitForTimeout(150)
    for (const offset of [40, 0]) {
      await page.evaluate(async offset => {
        const frame = document.querySelector('#frame')
        frame.style.transform = `translateX(${offset}px)`
        await Promise.all(frame.getAnimations().map(animation => animation.finished))
      }, offset)
      await page.waitForTimeout(100)
      const geometry = await page.evaluate(() => ({ actual: document.querySelector('#anchor').getBoundingClientRect().left, observed: window.anchorLeft }))
      assert.ok(Math.abs(geometry.actual - geometry.observed) <= 1, `animated anchor lost: ${JSON.stringify(geometry)}`)
    }
    // IntersectionObserver delivers asynchronously after the CSS animation finishes.
    // Require a quiet period before measuring idle, so a queued final update is not
    // mistaken for continuous polling when the whole browser suite runs in parallel.
    await page.waitForFunction(() => performance.now() - window.lastUpdate >= 250)
    const settled = await page.evaluate(() => window.updates)
    await page.waitForTimeout(200)
    assert.equal(await page.evaluate(() => window.updates), settled, 'position tracking sleeps after animation')
    await page.evaluate(() => window.stop())
  })
}

test('idle positioning sleeps, follows position-only moves, and respects modal visibility', async t => {
  const page = await setup(t)
  await page.evaluate(()=>{
    document.body.innerHTML='<div id="frame" style="margin-left:20px"><span id="anchor" style="display:inline-block;width:80px;height:24px"></span></div><div id="overlay"><button id="trigger">Bloom</button></div>'
    window.updates=0
    window.stop=window.api.watchSwitcherLayout(document.querySelector('#overlay'),document.querySelector('#anchor'),document.querySelector('#trigger'),covered=>{window.updates++;window.covered=covered;window.anchorLeft=document.querySelector('#anchor').getBoundingClientRect().left})
  })
  await page.waitForTimeout(250)
  const count=await page.evaluate(()=>window.updates)
  await page.waitForTimeout(250)
  assert.equal(await page.evaluate(()=>window.updates),count,'idle must not poll')
  await page.evaluate(()=>document.querySelector('#frame').style.marginLeft='140px')
  await page.waitForFunction(()=>window.anchorLeft>=140)
  await page.evaluate(()=>{const d=document.createElement('dialog');d.textContent='Settings';document.body.append(d);d.showModal()})
  await page.waitForFunction(()=>window.covered===true)
  await page.evaluate(()=>document.querySelector('dialog').close())
  await page.waitForFunction(()=>window.covered===false)
  await page.evaluate(()=>window.stop())
  const stopped=await page.evaluate(()=>window.updates)
  await page.evaluate(()=>document.querySelector('#frame').style.marginLeft='40px')
  await page.waitForTimeout(100)
  assert.equal(await page.evaluate(()=>window.updates),stopped)
})

test('client bundle parses and installs skin within cold-start budget', async t => {
  const clientCode = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  const page = await setup(t)
  const metrics = await page.evaluate(source => {
    const cleanups = []
    let registered = null
    window.__ModuleLoader__ = {
      load(def) { registered = def },
    }
    const t0 = performance.now()
    ;(0, eval)(source)
    const evalMs = performance.now() - t0

    const mockReact = { createElement: () => null, useEffect: () => {}, useState: v => [v, () => {}], useRef: v => ({ current: v }) }
    const mod = registered.factory(name => (name === 'react' ? mockReact : {}))
    const ctx = {
      effect(fn) { const d = fn(); if (typeof d === 'function') cleanups.push(d) },
      inject() {},
      on() { return () => {} },
      slots: {
        inject(_name, fn) { const d = fn(); if (typeof d === 'function') cleanups.push(d) },
        register() { return () => {} },
      },
    }
    const t1 = performance.now()
    mod.apply(ctx)
    const applyMs = performance.now() - t1
    const styleCount = document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length
    for (const fn of cleanups.reverse()) fn()
    const afterCleanup = document.querySelectorAll('style[data-plugin="dsh-bloom-theme"]').length
    return { evalMs, applyMs, totalMs: evalMs + applyMs, styleCount, afterCleanup }
  }, clientCode)

  assert.ok(metrics.styleCount >= 5, `expected injected stylesheets >= 5, got ${metrics.styleCount}`)
  assert.equal(metrics.afterCleanup, 0, 'expected all injected stylesheets removed on teardown')
  assert.ok(metrics.totalMs <= 300, `cold-start budget exceeded: total ${metrics.totalMs.toFixed(1)}ms (eval ${metrics.evalMs.toFixed(1)}ms, apply ${metrics.applyMs.toFixed(1)}ms)`)
})
