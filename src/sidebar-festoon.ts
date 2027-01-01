/** 节日挂饰：沿侧栏右缘垂下灯笼和鞭炮，点一下从下往上炸开。 */
import { ARIA_MODAL, subscribeDomMutations, watchModals } from './dom-observer.js'
import { isMotionAllowed } from './dom.js'
import { isGlassOff } from './glass.js'
import { LANG_CHANGE_EVENT, tr } from './lang.js'
import { COMPOSER_CARD, findComposerCard } from './season.js'
import { resolveFestival, type FestivalId } from './solar-festival.js'
import { watchAnchorMove } from './switcher-layout.js'

export const SIDEBAR_FESTOON_ID = 'dsh-bloom-sidebar-festoon'

const SIDEBAR = '[class*="_sidebarCol"]'
const HEADER = 'header[class*="_header"]'
const TARGETS = `${SIDEBAR}, ${HEADER}, ${COMPOSER_CARD}`
const WIDTH = 40
/** 空位不够时允许压住侧栏边缘的像素；侧栏文字离边缘更远。 */
const OVERLAP = 10
const PAIRS = 11
const PAIR_GAP = 15
const FIRST_PAIR_Y = 84
const POP_MS = 110
const REGROW_MS = 900
const WITH_CRACKERS: readonly FestivalId[] = ['new_year', 'chuxi', 'spring_festival']

let disposeFestoon: (() => void) | undefined

const lanternSVG = (y: number) => `<g transform="translate(24 ${y})">
    <circle r="23" class="sf-glow"/>
    <ellipse rx="15" ry="12.5" class="sf-lantern"/>
    <path d="M0-12.5v25M-7-11c-4 6-4 16 0 22M7-11c4 6 4 16 0 22" class="sf-rib"/>
    <path d="M-6-13h12M-6 13h12" class="sf-cap"/>
    <path d="M-3 14v8M0 14v11M3 14v8" class="sf-tassel"/>
  </g>`

function crackersSVG(): string {
  const last = FIRST_PAIR_Y + (PAIRS - 1) * PAIR_GAP
  const pairs = Array.from({ length: PAIRS }, (_, i) => {
    const cracker = (side: 1 | -1) => `<g transform="rotate(${side * 28})"><rect x="${side === 1 ? 1 : -16}" y="-3.6" width="15" height="7.2" rx="2"/><path d="M${side * 5}-3.6v7.2M${side * 13}-3.6v7.2"/></g>`
    return `<g transform="translate(24 ${FIRST_PAIR_Y + i * PAIR_GAP})"><g class="sf-pair" style="--i:${PAIRS - 1 - i}">${cracker(-1)}${cracker(1)}</g><path class="sf-flash" style="--i:${PAIRS - 1 - i}" d="M0-16 4-5 15-8 7 0l8 8-11-3L0 16-4 5-15 8-7 0l-8-8L-4-5Z"/></g>`
  }).join('')
  return `<path d="M24 50V${last + 14}" class="sf-rope"/>${pairs}<circle cx="24" cy="${last + 17}" r="3" class="sf-ember"/>`
}

function festoonSVG(festival: FestivalId): string {
  const crackers = WITH_CRACKERS.includes(festival)
  const height = crackers ? FIRST_PAIR_Y + PAIRS * PAIR_GAP + 16 : 124
  return `<svg width="${WIDTH}" height="${height}" viewBox="4 0 ${WIDTH} ${height}" aria-hidden="true">
    <path d="M24 0v18" class="sf-rope"/>${crackers ? '' : '<path d="M24 54v20" class="sf-rope"/>'}
    ${lanternSVG(30)}${crackers ? crackersSVG() : lanternSVG(86)}
  </svg>`
}

export function initSidebarFestoon(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeFestoon?.()
  let disposed = false
  let drawn: FestivalId | null = null
  let timer: number | undefined
  let sidebar: HTMLElement | null = null
  let card: HTMLElement | null = null
  let header: HTMLElement | null = null
  let stopMoves: (() => void)[] = []
  let dirty = true

  const el = document.createElement('button')
  el.type = 'button'
  el.id = SIDEBAR_FESTOON_ID
  el.hidden = true

  const findHosts = () => {
    dirty = false
    stopMoves.forEach((stop) => stop())
    sidebar = document.querySelector<HTMLElement>(SIDEBAR)
    header = document.querySelector<HTMLElement>(HEADER)
    card = findComposerCard()
    stopMoves = [sidebar, header, card].filter((node): node is HTMLElement => node !== null).map((node) => watchAnchorMove(node, place))
  }

  /** 侧栏和输入框之间放得下才挂。 */
  const place = () => {
    if (disposed) return
    const edge = sidebar?.getBoundingClientRect()
    const room = (card?.getBoundingClientRect().left ?? window.innerWidth) - (edge?.right ?? 0)
    const masked = Array.from(modals.elements).some((modal) => modal.matches(ARIA_MODAL))
    el.hidden = !drawn || !edge?.width || masked || room < WIDTH - OVERLAP || Boolean(sidebar?.closest('[data-sidebar-drawer]'))
    if (el.hidden || !edge) return
    el.style.left = `${edge.right - Math.max(0, WIDTH - room)}px`
    el.style.top = `${Math.max(0, header?.getBoundingClientRect().bottom ?? 0)}px`
  }

  const sync = () => {
    if (disposed) return
    if (!el.isConnected) (document.querySelector('.dsh-bloom-overlay') ?? document.body).append(el)
    if (dirty || sidebar?.isConnected === false || card?.isConnected === false || header?.isConnected === false) findHosts()
    const today = resolveFestival()
    const festival = !isGlassOff() && today && (WITH_CRACKERS.includes(today) || today === 'lantern') ? today : null
    if (festival !== drawn) {
      drawn = festival
      el.innerHTML = festival ? festoonSVG(festival) : ''
    }
    const clickable = festival !== null && WITH_CRACKERS.includes(festival) && isMotionAllowed()
    el.disabled = !clickable
    el.title = clickable ? tr('点一下，放鞭炮') : ''
    el.setAttribute('aria-label', tr('放鞭炮'))
    place()
  }

  el.addEventListener('click', () => {
    if (el.dataset.lit) return
    el.dataset.lit = 'true'
    timer = window.setTimeout(() => { delete el.dataset.lit }, PAIRS * POP_MS + REGROW_MS)
  })

  const modals = watchModals(place)
  const stopDomObserver = subscribeDomMutations((records) => {
    for (const { type, addedNodes, target, attributeName } of records) {
      if (type === 'childList') {
        for (const node of addedNodes) {
          if (node instanceof Element && (node.matches(TARGETS) || node.querySelector(TARGETS))) dirty = true
        }
      } else if (target === document.body && attributeName?.startsWith('data-bloom-')) {
        sync()
        return
      }
    }
    if (dirty) sync()
  })
  const daily = window.setInterval(sync, 60_000)
  window.addEventListener('resize', sync, { passive: true })
  window.addEventListener(LANG_CHANGE_EVENT, sync)
  sync()

  const dispose = () => {
    disposed = true
    window.clearInterval(daily)
    window.clearTimeout(timer)
    stopMoves.forEach((stop) => stop())
    modals.dispose()
    stopDomObserver()
    window.removeEventListener('resize', sync)
    window.removeEventListener(LANG_CHANGE_EVENT, sync)
    el.remove()
    if (disposeFestoon === dispose) disposeFestoon = undefined
  }
  disposeFestoon = dispose
  return dispose
}
