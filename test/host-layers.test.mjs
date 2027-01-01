import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

// Bloom 改宿主元素的外观，不能改里面弹层的命中结果：开关 Bloom 前后，同一个弹层要么都点得到，
// 要么都点不到。宿主元素来自 surfaces.ts 的 HOSTS，新加的会自动进入检查。

const { outputFiles } = await build({
  stdin: {
    contents: `
      import { COMPONENT_CSS } from './src/css/component.ts'
      import { GLASS_CSS } from './src/css/glass.ts'
      import { BACKGROUND_CSS } from './src/css/background.ts'
      import { BUTTON_CSS } from './src/css/button.ts'
      import { ADAPTIVE_CSS } from './src/css/adaptive.ts'
      import { SURFACES_CSS, HOSTS } from './src/css/surfaces.ts'
      window.bloom = { HOSTS, css: [COMPONENT_CSS, GLASS_CSS + BACKGROUND_CSS + BUTTON_CSS, ADAPTIVE_CSS + SURFACES_CSS] }`,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
test.after(() => browser.close())

// 层级相关的声明照抄 DSH 0.4.0-rc.2：AppFrame、ConversationRoot、InputBar、GoalBar 的 module.css。
const HTML = `<style>
body { margin:0; }
.x_frame { position:relative; overflow:hidden; display:grid; grid-template-columns:280px minmax(0,1fr); height:100vh; }
.x_sidebarCol { overflow:hidden; }
.x_centerCol { overflow:hidden; grid-column:2; }
.x_frame[data-sidebar-drawer] { overflow:clip; grid-template-columns:0 minmax(0,1fr); }
.x_frame[data-sidebar-drawer] .x_sidebarCol { position:absolute; inset:0 auto 0 0; width:280px; z-index:71; }
.x_drawerMask { display:none; position:absolute; inset:0; z-index:70; }
.x_frame[data-sidebar-drawer] .x_drawerMask { display:block; }
.x_root { position:relative; overflow:hidden; display:flex; flex-direction:column; height:100%; }
.x_header { flex:none; min-height:76px; }
.x_body { position:relative; display:flex; flex:1; min-height:0; }
.x_scrollBody { flex:1; overflow-y:auto; }
.x_viewArea { min-height:1200px; }
.x_composerSeat { position:sticky; bottom:0; z-index:9; will-change:transform; }
.x_bar { position:relative; isolation:isolate; height:36px; }
.x_card { position:relative; height:110px; }
</style>
<div class="x_frame">
  <div class="x_drawerMask"></div>
  <div class="x_sidebarCol"></div>
  <div class="x_centerCol"><div class="x_root" data-phase="active">
    <header class="x_header"></header>
    <div class="x_body"><div class="x_scrollBody" data-conversation-scroll>
      <div class="x_viewArea">正文</div>
      <div class="x_composerSeat" data-composer-seat><div class="x_composerStack">
        <div class="x_dock"><div class="x_bar"></div></div>
        <div class="x_card"></div>
      </div></div>
    </div></div>
  </div></div>
</div>`

const LAYOUTS = {
  wide: { width: 1280, height: 800, drawer: false },
  drawer: { width: 390, height: 800, drawer: true },
}

async function setup (t, { width, height, drawer }) {
  const context = await browser.newContext({ viewport: { width, height } })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.setContent(`<body>${HTML}</body>`)
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(drawer => {
    document.querySelector('.x_frame').toggleAttribute('data-sidebar-drawer', drawer)
    const styles = window.bloom.css.map(text => {
      const style = document.createElement('style')
      style.textContent = text
      document.head.append(style)
      return style
    })

    // 宿主骨架里没有的新选择器，按它自己的写法搭一个，放在正文前面。
    const hostOf = selector => {
      const found = document.querySelector(selector)
      if (found) return found
      let parent = document.querySelector('.x_root')
      for (const part of selector.split(/[\s>]+/).filter(Boolean)) {
        const el = document.createElement(part.match(/^[a-z]+/)?.[0] ?? 'div')
        for (const [, name] of part.matchAll(/\[class\*="([^"]+)"\]/g)) el.classList.add(`x${name}`)
        for (const [, name] of part.matchAll(/\.([\w-]+)/g)) el.classList.add(name)
        for (const [, name, value] of part.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)) el.setAttribute(name, value ?? '')
        parent.matches('.x_root') ? parent.prepend(el) : parent.append(el)
        parent = el
      }
      parent.style.minHeight = '40px'
      if (!parent.matches(selector)) throw new Error(`搭不出匹配 ${selector} 的元素，请把它加进宿主骨架`)
      return parent
    }
    for (const selector of window.bloom.HOSTS) hostOf(selector)

    const center = el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }
    const hits = () => {
      const out = {}
      for (const selector of window.bloom.HOSTS) {
        const host = document.querySelector(selector)
        const rect = host.getBoundingClientRect()
        const targets = {
          fixed: [['视口中央', [innerWidth / 2, innerHeight / 2]], ['输入框', center(document.querySelector('.x_card'))], ['自身', center(host)]],
          absolute: [['自身', center(host)], ['下方', [center(host)[0], rect.bottom + 40]], ['上方', [center(host)[0], rect.top - 40]]],
        }
        for (const [position, list] of Object.entries(targets)) for (const [where, [x, y]] of list) {
          if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue
          // 宿主的菜单都锚在一个 position: relative 的小容器上。
          const anchor = document.createElement('div')
          anchor.style.cssText = 'position:relative;width:0;height:0'
          const popup = document.createElement('button')
          popup.style.cssText = `position:${position};left:0;top:0;z-index:100;box-sizing:border-box;width:60px;height:30px;margin:0`
          anchor.append(popup)
          host.append(anchor)
          const origin = popup.getBoundingClientRect()
          if (position === 'fixed') out[`${selector} | 定位基准`] = `${origin.x},${origin.y}`
          popup.style.left = `${x - 30 - origin.x}px`
          popup.style.top = `${y - 15 - origin.y}px`
          out[`${selector} | ${position} | ${where}`] = document.elementFromPoint(x, y) === popup
          anchor.remove()
        }
      }
      return out
    }
    window.measure = (glass, dark, extra = '') => {
      const probe = document.createElement('style')
      probe.textContent = extra
      document.head.append(probe)
      styles.forEach(style => { style.disabled = glass === null })
      if (glass === null) delete document.body.dataset.bloomVariant
      else { document.body.dataset.bloomVariant = 'mist'; document.body.dataset.bloomGlass = glass }
      document.body.toggleAttribute('data-ds-dark-theme', dark)
      document.body.getBoundingClientRect()
      for (const animation of document.getAnimations()) {
        try { animation.finish() } catch { animation.cancel() }
      }
      const result = hits()
      probe.remove()
      return result
    }
  }, drawer)
  return page
}

const isHit = key => !key.endsWith('定位基准')
const changed = (host, bloom) => Object.keys(host).filter(key => isHit(key) && host[key] !== bloom[key])

for (const [name, layout] of Object.entries(LAYOUTS)) {
  test(`${name}：开关 Bloom 不改变宿主元素里弹层的命中结果`, async t => {
    const page = await setup(t, layout)
    for (const dark of [false, true]) {
      const host = await page.evaluate(dark => window.measure(null, dark), dark)
      for (const glass of ['liquid', 'frosted', 'matte', 'solid']) {
        const bloom = await page.evaluate(([glass, dark]) => window.measure(glass, dark), [glass, dark])
        assert.deepEqual(changed(host, bloom), [], `${glass} ${dark ? '深色' : '浅色'}：这些弹层的命中结果和宿主不一致`)
      }
    }
  })
}

test('每个宿主元素里：fixed 弹层按视口定位，两种弹层都点得到', async t => {
  const page = await setup(t, LAYOUTS.wide)
  const hosts = await page.evaluate(() => window.bloom.HOSTS)
  for (const glass of ['liquid', 'frosted', 'matte', 'solid']) {
    const bloom = await page.evaluate(glass => window.measure(glass, false), glass)
    for (const host of hosts) {
      assert.equal(bloom[`${host} | 定位基准`], '0,0', `${glass}：${host} 成了 fixed 弹层的定位基准，弹窗会偏走`)
      for (const position of ['fixed', 'absolute']) {
        assert.ok(Object.entries(bloom).some(([key, hit]) => key.startsWith(`${host} | ${position} |`) && hit), `${glass}：${host} 里的 ${position} 弹层全被挡住`)
      }
    }
  }
})

test('抽屉打开时，侧栏里的弹层都点得到', async t => {
  const page = await setup(t, LAYOUTS.drawer)
  const bloom = await page.evaluate(() => window.measure('liquid', false))
  const sidebar = Object.entries(bloom).filter(([key]) => key.startsWith('[class*="_sidebarCol"] | fixed'))
  assert.ok(sidebar.length > 0)
  assert.deepEqual(sidebar.filter(([, hit]) => !hit), [])
})

// 第三方浮动顶栏（#193）：滚动区用负 margin 从顶栏底下穿过，顶栏靠 z-index: 8 压在上面。
const FLOATING_HEADER = `
[data-dsh-glass-float] [data-phase=active] .x_header { position:relative; z-index:8; }
[data-dsh-glass-float] .x_body { margin-top:-95px; }`

const headerButtonHits = (page, extra = '') => page.evaluate(({ css, extra }) => {
  document.documentElement.setAttribute('data-dsh-glass-float', '')
  const host = document.createElement('style')
  host.textContent = css
  document.head.prepend(host)
  const button = document.createElement('button')
  button.style.cssText = 'width:60px;height:30px;margin:20px'
  document.querySelector('.x_header').append(button)
  const out = {}
  for (const glass of ['liquid', 'frosted', 'matte', 'solid']) for (const dark of [false, true]) {
    window.measure(glass, dark)
    const probe = document.createElement('style')
    probe.textContent = extra
    document.head.append(probe)
    const r = button.getBoundingClientRect()
    out[`${glass} ${dark ? '深色' : '浅色'}`] = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === button
    probe.remove()
  }
  return out
}, { css: FLOATING_HEADER, extra })

test('浮动顶栏压在穿过它的滚动区上，按钮点得中', async t => {
  const page = await setup(t, LAYOUTS.wide)
  const missed = Object.entries(await headerButtonHits(page)).filter(([, hit]) => !hit)
  assert.deepEqual(missed, [], '顶栏按钮被正文盖住')
})

test('浮动顶栏被写死层级时，按钮点不中', async t => {
  const page = await setup(t, LAYOUTS.wide)
  const hits = await headerButtonHits(page, 'html body header.x_header { z-index:0 !important; }')
  assert.deepEqual(Object.values(hits).filter(Boolean), [])
})

test('给宿主元素写死层级会被查出来', async t => {
  const page = await setup(t, LAYOUTS.wide)
  const { host, bloom } = await page.evaluate(() => ({
    host: window.measure(null, false),
    bloom: window.measure('liquid', false, window.bloom.HOSTS.map(s => `html body ${s}`).join(',') + '{ z-index: 0 !important; }'),
  }))
  const broken = changed(host, bloom).join('\n')
  assert.match(broken, /_sidebarCol/)
  assert.match(broken, /_header/)
})
