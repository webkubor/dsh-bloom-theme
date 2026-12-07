/**
 * 点击会话空白背景时的三重色散水波纹。
 *
 * 排除所有交互控件、消息气泡、输入区、侧栏、顶栏与正文段落；
 * 波纹落在 #dsh-bloom-ripples (z-index: -1)，动画结束后自动销毁，零常驻循环。
 */

import { isMotionAllowed } from './dom.js'

export const RIPPLES_ID = 'dsh-bloom-ripples'
const RIPPLE_THROTTLE_MS = 55
const MAX_ACTIVE_RIPPLES = 6
const RIPPLE_TTL_MS = 1150

const FOREGROUND_SELECTOR = [
  'button', 'a', 'input', 'textarea', 'select', 'label', 'summary', 'details', 'dialog',
  'img', 'video', 'audio', 'canvas', 'svg', 'pre', 'code', 'table',
  'p', 'li', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  '[contenteditable="true"]',
  '[role="button"]', '[role="link"]', '[role="menuitem"]', '[role="menuitemradio"]',
  '[role="option"]', '[role="radio"]', '[role="checkbox"]', '[role="switch"]',
  '[role="tab"]', '[role="treeitem"]', '[role="combobox"]', '[role="listbox"]',
  '[role="dialog"]', '[role="alertdialog"]', '[role="tooltip"]',
  '[class*="_composer"]', '[class*="_dock"]', 'div[class*="_bubble"]',
  '[class*="_toolRow"]', '[class*="_toolChanges"]', '[class*="_sidebarCol"]',
  'header[class*="_header"]', '[data-turn-process]', '[data-turn-trigger]', '[data-disclosure-header]',
  '.dsh-bloom-switcher', '.dsh-bloom-menu', '.dsh-bloom-detail', '#dsh-bloom-update-banner',
].join(',')

let disposeCurrent: (() => void) | undefined

export function buildRipplesLayer(doc: Document): HTMLElement {
  const el = doc.createElement('div')
  el.id = RIPPLES_ID
  el.className = RIPPLES_ID
  el.setAttribute('aria-hidden', 'true')
  return el
}

export function isAmbientBackgroundTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  if (!document.body || !document.body.contains(target)) return false
  return target.closest(FOREGROUND_SELECTOR) === null
}

export function initAmbientRipple(): () => void {
  if (typeof document === 'undefined') return () => {}
  disposeCurrent?.()

  let lastAt = 0
  let rippleSeq = 0
  let ownsLayer = false
  const timers = new Set<number>()

  const getOrCreateLayer = (): HTMLElement | null => {
    const existing = document.getElementById(RIPPLES_ID)
    if (existing) return existing
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const created = buildRipplesLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !isMotionAllowed() || document.hidden) return
    if (!isAmbientBackgroundTarget(e.target)) return
    const now = performance.now()
    if (lastAt > 0 && now - lastAt < RIPPLE_THROTTLE_MS) return
    lastAt = now

    const layer = getOrCreateLayer()
    if (!layer) return
    while (layer.childElementCount >= MAX_ACTIVE_RIPPLES) {
      layer.firstElementChild?.remove()
    }

    const ripple = document.createElement('span')
    ripple.className = 'dsh-bloom-ripple'
    ripple.style.left = `${e.clientX.toFixed(1)}px`
    ripple.style.top = `${e.clientY.toFixed(1)}px`
    ripple.style.setProperty('--r-size', `${(280 + (rippleSeq++ % 3) * 32).toFixed(0)}px`)

    let cleaned = false
    let timerId = 0
    const cleanup = () => {
      if (cleaned) return
      cleaned = true
      if (timerId) {
        window.clearTimeout(timerId)
        timers.delete(timerId)
      }
      ripple.remove()
    }
    ripple.addEventListener('animationend', (ev) => {
      if (ev.target === ripple) cleanup()
    })
    timerId = window.setTimeout(cleanup, RIPPLE_TTL_MS)
    timers.add(timerId)
    layer.appendChild(ripple)
  }

  document.addEventListener('pointerdown', onPointerDown, { passive: true })

  const dispose = () => {
    document.removeEventListener('pointerdown', onPointerDown)
    for (const id of timers) window.clearTimeout(id)
    timers.clear()
    const layer = document.getElementById(RIPPLES_ID)
    if (layer) {
      if (ownsLayer) layer.remove()
      else layer.replaceChildren()
    }
    if (disposeCurrent === dispose) disposeCurrent = undefined
  }
  disposeCurrent = dispose
  return dispose
}
