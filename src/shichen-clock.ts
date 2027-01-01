/**
 * 十二时辰中国风罗盘时钟 —— 挂在页面右下角，按现实时间转动指针并点亮当前时辰。
 * 零常驻 rAF：仅在挂载、每分钟整点、焦点恢复或主题/季节切换时刷新一次。
 */
import { ARIA_MODAL, subscribeDomMutations, watchModals } from './dom-observer.js'
import { readClockEnabled, syncDecorControls } from './decor-controls.js'
import { getLang, LANG_CHANGE_EVENT, tr } from './lang.js'
import { COMPOSER_CARD, findComposerCard, calendarSeason, resolveShichen } from './season.js'
import { SHICHEN_CLOCK_ID } from './meta.js'
import { resolveCalendarMoment } from './solar-festival.js'

export { SHICHEN_CLOCK_ID }

const DIZHI: readonly (readonly [string, string])[] = [
  ['子鼠', 'Zi'], ['丑牛', 'Chou'], ['寅虎', 'Yin'], ['卯兔', 'Mao'],
  ['辰龙', 'Chen'], ['巳蛇', 'Si'], ['午马', 'Wu'], ['未羊', 'Wei'],
  ['申猴', 'Shen'], ['酉鸡', 'You'], ['戌狗', 'Xu'], ['亥猪', 'Hai'],
]

const SEASON_TAG: Record<string, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
}

let disposeClock: (() => void) | undefined

function clockAngles(date: Date): { index: number; deg: number } {
  const h = date.getHours()
  const m = date.getMinutes()
  // 子时中点在 00:00（正上方 0°），每 2 小时走 30°（每分钟 0.25°）
  const deg = (((h + m / 60) * 15) % 360 + 360) % 360
  const index = Math.floor(((h + 1) % 24) / 2)
  return { index, deg }
}

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)]
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const [sx, sy] = polar(cx, cy, r, startDeg)
  const [ex, ey] = polar(cx, cy, r, endDeg)
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`
}

function renderClockSVG(date: Date): string {
  const { index, deg } = clockAngles(date)
  const shichen = resolveShichen(date)
  const season = calendarSeason(date)
  const isEn = getLang() === 'en'
  const cx = 100
  const cy = 100
  const ringR = 66
  const labelR = 85

  const ticks: string[] = []
  for (let i = 0; i < 60; i++) {
    const a = i * 6
    const major = i % 5 === 0
    const [x1, y1] = polar(cx, cy, ringR - (major ? 4.5 : 2), a)
    const [x2, y2] = polar(cx, cy, ringR, a)
    ticks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${major ? 'sc-tick-major' : 'sc-tick-minor'}"/>`)
  }

  const labels = DIZHI.map(([zh, en], i) => {
    const a = i * 30
    const [x, y] = polar(cx, cy, labelR, a)
    const active = i === index
    const text = isEn ? en : zh
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="sc-label${active ? ' is-active' : ''}" text-anchor="middle" dominant-baseline="central">${text}</text>`
  }).join('')

  const [tipX, tipY] = polar(cx, cy, ringR, deg)
  const [tailX, tailY] = polar(cx, cy, 12, deg + 180)
  const [innerX, innerY] = polar(cx, cy, 10, deg)
  const trail = arcPath(cx, cy, ringR, deg - 36, deg)
  const { badge } = resolveCalendarMoment(date)
  const prefix = badge ? tr(badge.label) : (isEn ? tr(SEASON_TAG[season] ?? '') : (SEASON_TAG[season] ?? ''))
  const sub = `${prefix} · ${shichen.name}`

  return `<svg class="dsh-bloom-shichen-clock__svg" viewBox="0 0 200 200" width="156" height="156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="sc-bg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" class="sc-bg-in"/>
        <stop offset="72%" class="sc-bg-mid"/>
        <stop offset="100%" class="sc-bg-out"/>
      </radialGradient>
      <linearGradient id="sc-beam" x1="${cx}" y1="${cy}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" gradientUnits="userSpaceOnUse">
        <stop offset="0%" class="sc-beam-0"/>
        <stop offset="68%" class="sc-beam-1"/>
        <stop offset="100%" class="sc-beam-2"/>
      </linearGradient>
      <linearGradient id="sc-trail" x1="${polar(cx, cy, ringR, deg - 36)[0].toFixed(1)}" y1="${polar(cx, cy, ringR, deg - 36)[1].toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0"/>
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.92"/>
      </linearGradient>
      <filter id="sc-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${ringR}" fill="url(#sc-bg)"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR}" class="sc-ring"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR - 13}" class="sc-ring-inner"/>
    ${ticks.join('')}
    <path d="${trail}" class="sc-trail" stroke="url(#sc-trail)" stroke-width="2.6" stroke-linecap="round" filter="url(#sc-glow)"/>
    <line x1="${innerX.toFixed(1)}" y1="${innerY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" class="sc-beam-halo" stroke="url(#sc-beam)" stroke-width="5.2" stroke-linecap="round" opacity="0.34" filter="url(#sc-glow)"/>
    <line x1="${tailX.toFixed(1)}" y1="${tailY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" class="sc-hand" stroke="url(#sc-beam)" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="3.4" class="sc-tip"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" class="sc-hub-outer"/>
    <circle cx="${cx}" cy="${cy}" r="2.3" class="sc-hub-inner"/>
    ${labels}
    <text x="${cx}" y="${cy + 27}" class="sc-sub" text-anchor="middle">${sub}</text>
  </svg>`
}

export function buildShichenClockLayer(doc: Document): HTMLElement {
  const el = doc.createElement('div')
  el.id = SHICHEN_CLOCK_ID
  el.className = SHICHEN_CLOCK_ID
  el.setAttribute('aria-hidden', 'true')
  el.hidden = true
  return el
}

function addsComposerCard(record: MutationRecord): boolean {
  for (const node of record.addedNodes) {
    if (node instanceof Element && (node.matches(COMPOSER_CARD) || node.querySelector(COMPOSER_CARD))) return true
  }
  return false
}

export function initShichenClock(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeClock?.()

  let disposed = false
  let ownsLayer = false
  let layer: HTMLElement | null = null
  let lastKey = ''
  let timer: number | undefined
  let card: HTMLElement | null = null
  let cardDirty = true

  const getOrCreateLayer = (): HTMLElement | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${SHICHEN_CLOCK_ID}`))
    const preferred = matches.find((el) => el.closest('.dsh-bloom-overlay') !== null) ?? matches[0]
    if (preferred) {
      for (const el of matches) {
        if (el !== preferred) el.remove()
      }
      if (preferred.closest('.dsh-bloom-overlay') !== null) ownsLayer = false
      return preferred
    }
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const created = buildShichenClockLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  // 拖宽输入框不触发窗口 resize，也没有过渡动画，只能看它自己的尺寸。
  const cardResize = new ResizeObserver(() => sync())
  const isCrowded = () => {
    if (window.innerWidth < 1140) return true
    if (cardDirty || (card && !(card.isConnected && card.matches(COMPOSER_CARD)))) {
      card = findComposerCard()
      cardDirty = false
      cardResize.disconnect()
      if (card) cardResize.observe(card)
    }
    const cardRight = card?.getBoundingClientRect().right ?? 0
    return cardRight > 0 && window.innerWidth - cardRight < 184
  }

  const sync = () => {
    if (disposed) return
    if (!layer?.isConnected) {
      layer = getOrCreateLayer()
      lastKey = ''
    }
    if (!layer) return

    const enabled = readClockEnabled()
    const crowded = enabled && isCrowded()
    if (layer.dataset.crowded !== String(crowded)) {
      layer.dataset.crowded = String(crowded)
      syncDecorControls(document)
    }
    const modalOpen = Array.from(modals.elements).some((m) => m.matches(ARIA_MODAL))
    if (!enabled || modalOpen || crowded) {
      if (!layer.hidden) layer.hidden = true
      return
    }

    const now = new Date()
    const season = calendarSeason(now)
    const badgeId = resolveCalendarMoment(now).badge?.id ?? ''
    const lang = getLang()
    const dark = document.body?.hasAttribute('data-ds-dark-theme') ? 'd' : 'l'
    const key = `${now.getHours()}:${now.getMinutes()}:${season}:${badgeId}:${lang}:${dark}`
    if (key !== lastKey) {
      lastKey = key
      layer.dataset.bloomSeason = season
      layer.innerHTML = renderClockSVG(now)
    }
    if (layer.hidden) layer.hidden = false
  }

  const rescan = () => {
    cardDirty = true
    sync()
  }

  // 弹窗开关很频繁，只走 sync，不全页查找输入框。
  const modals = watchModals(sync)
  const stopDomObserver = subscribeDomMutations((records) => {
    if (records.some(addsComposerCard)) {
      rescan()
      return
    }
    for (const rec of records) {
      if (rec.type === 'attributes' && (
        rec.attributeName === 'data-bloom-frost' ||
        rec.attributeName === 'data-bloom-clock' ||
        rec.attributeName === 'data-bloom-season-choice' ||
        rec.attributeName === 'data-bloom-season-override' ||
        rec.attributeName === 'data-bloom-festival-override' ||
        rec.attributeName === 'data-ds-dark-theme'
      )) {
        sync()
        return
      }
    }
  })

  const onVisible = () => { if (!document.hidden) rescan() }
  window.addEventListener('resize', rescan, { passive: true })
  window.addEventListener('focus', rescan, { passive: true })
  window.addEventListener(LANG_CHANGE_EVENT, sync)
  document.addEventListener('transitionend', sync, { passive: true, capture: true })
  document.addEventListener('visibilitychange', onVisible)
  timer = window.setInterval(rescan, 60_000)

  sync()

  const dispose = () => {
    disposed = true
    if (timer !== undefined) window.clearInterval(timer)
    modals.dispose()
    stopDomObserver()
    cardResize.disconnect()
    window.removeEventListener('resize', rescan)
    window.removeEventListener('focus', rescan)
    window.removeEventListener(LANG_CHANGE_EVENT, sync)
    document.removeEventListener('transitionend', sync, true)
    document.removeEventListener('visibilitychange', onVisible)
    for (const cur of Array.from(document.querySelectorAll<HTMLElement>(`#${SHICHEN_CLOCK_ID}`))) {
      if (ownsLayer && cur.closest('.dsh-bloom-overlay') === null) cur.remove()
      else { cur.hidden = true; cur.replaceChildren() }
    }
    if (disposeClock === dispose) disposeClock = undefined
  }
  disposeClock = dispose
  return dispose
}
