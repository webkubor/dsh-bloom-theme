/** 节日挂饰：鞭炮盘在侧栏右缘的上面一截，点一下从下往上炸开；元宵换成灯笼。 */
import { ARIA_MODAL, subscribeDomMutations, watchModals } from './dom-observer.js'
import { readMotion } from './dom.js'
import { isGlassOff } from './glass.js'
import { LANG_CHANGE_EVENT, tr } from './lang.js'
import { drawLantern } from './festival-scene.js'
import { layoutCrackers, paintCrackers, SHOW_MS, type CrackerString } from './firecracker-art.js'
import { COMPOSER_CARD, findComposerCard } from './season.js'
import { resolveFestival, type FestivalId } from './solar-festival.js'
import { watchAnchorMove } from './switcher-layout.js'

export const SIDEBAR_FESTOON_ID = 'dsh-bloom-sidebar-festoon'

const SIDEBAR = '[class*="_sidebarCol"]'
const HEADER = 'header[class*="_header"]'
const TARGETS = `${SIDEBAR}, ${HEADER}, ${COMPOSER_CARD}`
/** 可点的宽度；画布更宽，留给炸开的纸屑，不接鼠标。 */
const WIDTH = 32
const CANVAS_WIDTH = 180
const BOTTOM_GAP = 16
const MAX_HEIGHT = 320
const DOCK_RANGE = 120
const WITH_CRACKERS: readonly FestivalId[] = ['new_year', 'chuxi', 'spring_festival']

let disposeFestoon: (() => void) | undefined

export function initSidebarFestoon(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeFestoon?.()
  let disposed = false
  let winBlurred = false
  let motionAllowed = true
  let drawn: FestivalId | null = null
  let frame = 0
  let sidebar: HTMLElement | null = null
  let card: HTMLElement | null = null
  let header: HTMLElement | null = null
  let stopMoves: (() => void)[] = []
  let dirty = true
  let height = 0
  let ratio = 0
  let string: CrackerString | undefined
  const matchQuery = (q: string) => (typeof window.matchMedia === 'function' ? window.matchMedia(q) : null)
  const reduced = matchQuery('(prefers-reduced-motion: reduce)')
  const forcedColors = matchQuery('(forced-colors: active)')
  const moreContrast = matchQuery('(prefers-contrast: more)')
  let reducedMatches = reduced?.matches ?? false
  let forcedColorsMatches = forcedColors?.matches ?? false
  let moreContrastMatches = moreContrast?.matches ?? false

  const refreshMotion = () => {
    const attr = document.body?.getAttribute('data-bloom-motion')
    motionAllowed = attr !== 'off' && attr !== 'reduced' && !reducedMatches && readMotion()
  }

  const el = document.createElement('button')
  el.type = 'button'
  el.id = SIDEBAR_FESTOON_ID
  el.hidden = true
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  el.append(canvas)

  const paint = (elapsed: number | null) => {
    const ctx = canvas.getContext('2d')
    if (!ctx || !drawn) return
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, CANVAS_WIDTH, height)
    ctx.translate(CANVAS_WIDTH / 2, 0)
    if (string) return paintCrackers(ctx, string, elapsed)
    ctx.strokeStyle = '#c98f2e'
    ctx.beginPath()
    ctx.lineTo(0, 0)
    ctx.lineTo(0, 92)
    ctx.stroke()
    for (const y of [34, 100]) drawLantern(ctx, 0, y, 15, document.body.hasAttribute('data-ds-dark-theme'))
  }

  const stopBlast = (restore = false) => {
    const active = frame !== 0 || Boolean(el.dataset.lit)
    if (frame) {
      window.cancelAnimationFrame(frame)
      frame = 0
    }
    delete el.dataset.lit
    if (restore && active && !disposed) paint(null)
  }

  const redraw = (nextHeight: number) => {
    stopBlast()
    height = nextHeight
    ratio = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = CANVAS_WIDTH * ratio
    canvas.height = height * ratio
    canvas.style.height = el.style.height = `${height}px`
    string = drawn && WITH_CRACKERS.includes(drawn) ? layoutCrackers(height, ratio) : undefined
    paint(null)
  }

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
    el.hidden = !drawn || !edge?.width || masked || room < WIDTH || Boolean(sidebar?.closest('[data-sidebar-drawer]'))
    if (el.hidden || !edge) {
      stopBlast(true)
      return
    }
    const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0)
    el.style.left = `${edge.right}px`
    el.style.top = `${top}px`
    const seat = card?.getBoundingClientRect()
    // 会话页输入框停在底部，它的渐隐底会盖住鞭炮，窗口矮时收在它上沿
    const docked = seat && seat.bottom > window.innerHeight - DOCK_RANGE
    const floor = docked ? seat.top : Math.min(edge.bottom, window.innerHeight)
    const fit = Math.min(MAX_HEIGHT, Math.max(0, Math.round(floor - top - BOTTOM_GAP)))
    if (fit !== height || ratio !== Math.min(2, window.devicePixelRatio || 1)) redraw(fit)
  }

  const sync = () => {
    if (disposed) return
    if (!el.isConnected) (document.querySelector('.dsh-bloom-overlay') ?? document.body).append(el)
    if (dirty || sidebar?.isConnected === false || card?.isConnected === false || header?.isConnected === false) findHosts()
    const today = resolveFestival()
    const glassOff = forcedColorsMatches || moreContrastMatches || isGlassOff()
    const festival = !glassOff && today && (WITH_CRACKERS.includes(today) || today === 'lantern') ? today : null
    if (festival !== drawn) {
      drawn = festival
      height = 0
    }
    refreshMotion()
    const clickable = festival !== null && WITH_CRACKERS.includes(festival) && motionAllowed
    el.disabled = !clickable
    el.title = clickable ? tr('点一下，放鞭炮') : ''
    el.setAttribute('aria-label', tr('放鞭炮'))
    place()
    if (!clickable) stopBlast(true)
  }

  el.addEventListener('click', () => {
    if (disposed || el.disabled || el.dataset.lit || document.hidden || winBlurred || !motionAllowed) return
    el.dataset.lit = 'true'
    const start = performance.now()
    const burn = (now: number) => {
      frame = 0
      if (disposed || document.hidden || winBlurred || !motionAllowed) {
        stopBlast(true)
        return
      }
      const elapsed = Math.max(0, now - start)
      if (elapsed >= SHOW_MS) {
        stopBlast(true)
        return
      }
      paint(elapsed)
      frame = window.requestAnimationFrame(burn)
    }
    frame = window.requestAnimationFrame(burn)
  })

  const onReducedChange = (e?: MediaQueryListEvent) => {
    reducedMatches = e ? e.matches : (reduced?.matches ?? false)
    sync()
  }
  const onForcedColorsChange = (e?: MediaQueryListEvent) => {
    forcedColorsMatches = e ? e.matches : (forcedColors?.matches ?? false)
    sync()
  }
  const onMoreContrastChange = (e?: MediaQueryListEvent) => {
    moreContrastMatches = e ? e.matches : (moreContrast?.matches ?? false)
    sync()
  }
  const onBlur = () => {
    winBlurred = true
    stopBlast(true)
  }
  const onFocus = () => {
    winBlurred = false
  }
  const onVisibility = () => {
    if (document.hidden) stopBlast(true)
    else sync()
  }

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
  const daily = window.setInterval(() => { if (!document.hidden) sync() }, 60_000)
  reduced?.addEventListener?.('change', onReducedChange)
  forcedColors?.addEventListener?.('change', onForcedColorsChange)
  moreContrast?.addEventListener?.('change', onMoreContrastChange)
  window.addEventListener('blur', onBlur)
  window.addEventListener('focus', onFocus)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('resize', sync, { passive: true })
  window.addEventListener(LANG_CHANGE_EVENT, sync)
  sync()

  const dispose = () => {
    disposed = true
    window.clearInterval(daily)
    stopBlast()
    stopMoves.forEach((stop) => stop())
    modals.dispose()
    stopDomObserver()
    reduced?.removeEventListener?.('change', onReducedChange)
    forcedColors?.removeEventListener?.('change', onForcedColorsChange)
    moreContrast?.removeEventListener?.('change', onMoreContrastChange)
    window.removeEventListener('blur', onBlur)
    window.removeEventListener('focus', onFocus)
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('resize', sync)
    window.removeEventListener(LANG_CHANGE_EVENT, sync)
    el.remove()
    if (disposeFestoon === dispose) disposeFestoon = undefined
  }
  disposeFestoon = dispose
  return dispose
}
