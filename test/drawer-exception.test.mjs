import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

// 窄屏（<768px）下宿主把侧栏画成抽屉浮层：absolute + z-index:71，底下压着
// z-index:70 的 .drawerMask。Bloom 的玻璃/材质层会把它改回 relative、清空底色、
// 把 z-index 压到 0 —— 列表和聊天叠成半透明、点击和滑动被遮罩吃掉（issue #161）。
// 这里只钉住两条契约：抽屉期间侧栏必须仍是「宿主自己的组合」，桌面不受影响。

const { outputFiles } = await build({
  stdin: {
    contents: `import { ADAPTIVE_CSS } from './src/css/adaptive.ts';
      import { SURFACES_CSS } from './src/css/surfaces.ts';
      window.fixture = { css: [ADAPTIVE_CSS, SURFACES_CSS] };`,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
test.after(() => browser.close())

const rows = Array.from({ length: 60 }, (_, i) => `<div data-row="${i}">会话 ${i}</div>`).join('')

// 宿主样式照 AppFrame.module.css 的 drawer 分支抄：抽屉是绝对定位浮层，
// 桌面宽屏是 grid 第一列。类名走 [class*="_frame"] / [class*="_sidebarCol"]。
const HTML = `<style>
body { margin:0; --dsw-specific-sidebar-fill: rgb(20,23,26); }
.host_frame { display:grid; grid-template-columns:0px minmax(400px,1fr) 0px; height:640px; position:relative; overflow:clip; }
.host_frame:not([data-sidebar-drawer]) { grid-template-columns:280px minmax(400px,1fr) 0px; }
.host_sidebarCol { position:relative; z-index:0; width:280px; height:100%; overflow:auto; background:transparent; }
.host_frame[data-sidebar-drawer] .host_sidebarCol { position:absolute; inset:0 auto 0 0; grid-area:auto; z-index:71; }
.host_drawerMask { position:absolute; inset:0; z-index:70; background:rgba(0,0,0,.45); }
.host_centerCol { padding:12px; background:rgb(10,11,12); color:#ddd; overflow:auto; }
</style>
<div class="host_frame" data-sidebar-drawer>
  <div class="host_drawerMask"></div>
  <div class="host_sidebarCol" id="sidebar" style="width:280px"><div class="host_list">${rows}</div></div>
  <div class="host_centerCol">聊天正文应当被抽屉盖住</div>
</div>`

async function setup(t) {
  const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://bloom.test/', route =>
    route.fulfill({ contentType: 'text/html', body: `<html><body data-bloom-variant="mist">${HTML}</body></html>` }),
  )
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    for (const css of window.fixture.css) {
      const style = document.createElement('style')
      style.textContent = css
      document.head.append(style)
    }
  })
  return page
}

const measure = page =>
  page.evaluate(() => {
    const sidebar = document.querySelector('#sidebar')
    const computed = getComputedStyle(sidebar)
    const before = getComputedStyle(sidebar, '::before')
    sidebar.scrollTop = 0
    sidebar.scrollTop = 300
    const scrolled = sidebar.scrollTop
    sidebar.scrollTop = 0
    const hit = document.elementFromPoint(40, 24)
    return {
      position: computed.position,
      zIndex: computed.zIndex,
      background: computed.backgroundColor,
      backdrop: computed.backdropFilter,
      beforeContent: before.content,
      beforeBackdrop: before.backdropFilter,
      hitRow: hit ? hit.closest('[data-row]') !== null : false,
      scrolled,
    }
  })

test('drawer 打开时侧栏保持 absolute、不透明、压在遮罩之上', async t => {
  const page = await setup(t)
  const m = await measure(page)
  assert.equal(m.position, 'absolute', '抽屉侧栏必须是绝对定位浮层')
  assert.equal(m.zIndex, '71', 'z-index 必须高过 z-index:70 的 .drawerMask')
  assert.equal(m.background, 'rgb(20, 23, 26)', '抽屉侧栏必须是不透明底色，不能透明')
  assert.equal(m.beforeContent, 'none', '抽屉侧栏不能再叠玻璃 ::before')
  assert.equal(m.beforeBackdrop, 'none', '抽屉侧栏不能保留 backdrop-filter')
  assert.ok(m.hitRow, '点击必须落在列表行上，而不是被遮罩吃掉')
  assert.ok(m.scrolled > 0, '列表必须能上下滚动')
})

test('桌面（无 data-sidebar-drawer）保留 Bloom 的玻璃外观', async t => {
  const page = await setup(t)
  await page.evaluate(() => document.querySelector('.host_frame').removeAttribute('data-sidebar-drawer'))
  const m = await measure(page)
  assert.equal(m.position, 'relative', '桌面侧栏不应被抽屉规则命中')
  assert.equal(m.background, 'rgba(0, 0, 0, 0)', '桌面侧栏仍由 Bloom 的玻璃层负责底色')
  assert.equal(m.beforeContent, '""', '桌面侧栏的玻璃 ::before 必须还在')
})

test('桌面侧栏中的 fixed 弹窗可以盖住聊天输入框并接收点击', async t => {
  const page = await setup(t)
  await page.setViewportSize({ width: 1280, height: 720 })
  const hit = await page.evaluate(() => {
    document.querySelector('.host_frame').removeAttribute('data-sidebar-drawer')
    document.querySelector('.host_drawerMask').remove()
    const composer = document.createElement('div')
    composer.style.cssText = 'position:relative; z-index:9; height:100%'
    document.querySelector('.host_centerCol').replaceChildren(composer)
    const dialog = document.createElement('button')
    dialog.style.cssText = 'position:fixed; inset:0; margin:auto; width:200px; height:80px; z-index:1000'
    document.querySelector('#sidebar').append(dialog)
    return document.elementFromPoint(innerWidth / 2, innerHeight / 2) === dialog
  })
  assert.ok(hit, '侧栏不能创建把弹窗压在输入框下方的层叠上下文')
})
