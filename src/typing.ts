/**
 * 输入时的呼吸光、顶沿微光天际线与星辉弹出。
 *
 * 做法：
 *   1. 在捕获阶段监听 composer 输入框，有输入时给 <body> 打上 data-bloom-typing="true"，
 *      停手 900ms 或失焦后撤掉。
 *   2. 输入时通过单帧 rAF 做 FastDOM 读写分离：先测量 composer 卡片与光标坐标，再在
 *      #dsh-bloom-typing-sparks 图层沿输入框正上方弹出高密度星辉并点亮顶沿天际线，
 *      动画结束后由 animationend / 超时兜底自动销毁，空闲时零节点、零常驻循环。
 */

import { isMotionAllowed, readMotion } from './dom.js'

const TYPING_ATTR = 'data-bloom-typing'
export const TYPING_SPARKS_ID = 'dsh-bloom-typing-sparks'
const IDLE_MS = 900
const SPARK_THROTTLE_MS = 32
const MAX_ACTIVE_SPARKS = 72
const SPARK_TTL_MS = 1450

let disposeCurrent: (() => void) | undefined

export function buildTypingSparksLayer(doc: Document): HTMLElement {
  const el = doc.createElement('div')
  el.id = TYPING_SPARKS_ID
  el.className = TYPING_SPARKS_ID
  el.setAttribute('aria-hidden', 'true')
  return el
}

function isComposerInput(el: EventTarget | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false
  if (el.closest('[class*="_composer"]') === null) return false
  const tag = el.tagName
  if (tag === 'TEXTAREA') return true
  if (tag === 'INPUT') {
    const type = (el as HTMLInputElement).type
    return type === 'text' || type === 'search' || type === 'email'
  }
  return el.isContentEditable
}

function setTyping(on: boolean): void {
  const body = document.body
  if (!body) return
  if (on && readMotion()) body.setAttribute(TYPING_ATTR, 'true')
  else body.removeAttribute(TYPING_ATTR)
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

function estimateCaretX(target: HTMLElement, cardRect: DOMRect): number {
  const minX = cardRect.left + 16
  const maxX = Math.max(minX, cardRect.right - 16)

  if (target.isContentEditable) {
    const sel = document.getSelection()
    if (sel && sel.rangeCount > 0 && target.contains(sel.focusNode)) {
      const range = sel.getRangeAt(0)
      const rect = range.getClientRects()[0] ?? range.getBoundingClientRect()
      if (rect && (rect.width > 0 || rect.height > 0 || rect.left > 0)) {
        if (rect.left >= cardRect.left && rect.left <= cardRect.right) {
          return clamp(rect.left, minX, maxX)
        }
      }
    }
  } else if (target instanceof HTMLTextAreaElement || target instanceof HTMLInputElement) {
    const inRect = target.getBoundingClientRect()
    const cs = window.getComputedStyle(target)
    const fs = parseFloat(cs.fontSize) || 14
    const pl = parseFloat(cs.paddingLeft) || 12
    const pr = parseFloat(cs.paddingRight) || 12
    const innerW = Math.max(40, inRect.width - pl - pr)
    const pos = target.selectionEnd ?? target.value.length
    const line = target.value.slice(0, pos).split('\n').pop() ?? ''
    let lineW = 0
    for (let i = 0; i < line.length; i++) {
      lineW += line.charCodeAt(i) > 0x2e7f ? fs : fs * 0.56
    }
    return clamp(inRect.left + pl + (lineW % innerW), minX, maxX)
  }

  return clamp(cardRect.left + cardRect.width * 0.35, minX, maxX)
}

function resolveBurstCount(e: Event): number {
  if (typeof InputEvent !== 'undefined' && e instanceof InputEvent) {
    if (e.inputType?.startsWith('delete')) return 2
    if (typeof e.data === 'string' && /[!！?？\n]/.test(e.data)) return 12
    if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') return 12
  }
  return 8
}

/**
 * 装上监听，返回卸载函数。
 * 重复调用先卸载上一份；调用方把返回值交给 ctx.effect 即可随插件回收。
 */
export function initTypingGlow(): () => void {
  if (typeof document === 'undefined') return () => {}
  disposeCurrent?.()

  let idleTimer: number | undefined
  let rafId = 0
  let lastEmitAt = 0
  let pendingBurst = 0
  let pendingTarget: HTMLElement | null = null
  let toneSeq = 0
  let ownsLayer = false
  const sparkTimers = new Set<number>()

  const clearIdle = () => {
    if (idleTimer !== undefined) { window.clearTimeout(idleTimer); idleTimer = undefined }
  }

  const deactivateHorizon = () => {
    const layer = document.getElementById(TYPING_SPARKS_ID)
    const horizon = layer?.querySelector<HTMLElement>('.dsh-bloom-typing-horizon')
    if (horizon) horizon.removeAttribute('data-active')
  }

  const getOrCreateLayer = (): HTMLElement | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${TYPING_SPARKS_ID}`))
    const existing = matches.find((el) => el.closest('.dsh-bloom-overlay') !== null) ?? matches[0]
    if (existing) {
      for (const el of matches) {
        if (el !== existing) el.remove()
      }
      if (existing.closest('.dsh-bloom-overlay') !== null) ownsLayer = false
      return existing
    }
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const created = buildTypingSparksLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  const emitSparks = () => {
    rafId = 0
    const target = pendingTarget
    const count = pendingBurst
    pendingTarget = null
    pendingBurst = 0

    if (!target || !target.isConnected || count <= 0) return
    if (!isMotionAllowed() || document.hidden) return

    // ── Measure 阶段（零 DOM 写入）───────────────────────────────────────
    const composer = target.closest<HTMLElement>('[class*="_composer"]')
    const card = composer?.querySelector<HTMLElement>('div[class*="_card"]') ?? composer ?? target
    const cardRect = card.getBoundingClientRect()
    if (cardRect.width <= 0 || cardRect.height <= 0) return
    const topEdge = cardRect.top
    const caretX = estimateCaretX(target, cardRect)

    // ── Mutate 阶段（集中写入）───────────────────────────────────────────
    const layer = getOrCreateLayer()
    if (!layer) return

    let horizon = layer.querySelector<HTMLElement>('.dsh-bloom-typing-horizon')
    if (!horizon) {
      horizon = document.createElement('span')
      horizon.className = 'dsh-bloom-typing-horizon'
      layer.appendChild(horizon)
    }
    horizon.style.left = `${cardRect.left.toFixed(1)}px`
    horizon.style.top = `${topEdge.toFixed(1)}px`
    horizon.style.width = `${cardRect.width.toFixed(1)}px`
    horizon.dataset.active = 'true'

    const activeSparks = layer.querySelectorAll<HTMLElement>('i.dsh-bloom-typing-spark')
    const overflow = activeSparks.length + count - MAX_ACTIVE_SPARKS
    for (let i = 0; i < overflow && i < activeSparks.length; i++) {
      activeSparks[i].remove()
    }

    const focusCount = Math.ceil(count * 0.55)
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('i')
      const isStar = i % 4 === 0
      spark.className = isStar ? 'dsh-bloom-typing-spark is-star' : 'dsh-bloom-typing-spark'

      const tone = toneSeq++ % 4
      if (tone > 0) spark.dataset.tone = String(tone)

      const x = i < focusCount
        ? clamp(caretX + (Math.random() - 0.5) * 84, cardRect.left + 8, cardRect.right - 8)
        : cardRect.left + (0.04 + Math.random() * 0.92) * cardRect.width

      const size = isStar
        ? 5.4 + Math.random() * 3.0
        : Math.random() < 0.25
          ? 3.4 + Math.random() * 1.6
          : 1.6 + Math.random() * 1.8

      const angle = (-32 - Math.random() * 116) * (Math.PI / 180)
      const dist = 22 + Math.pow(Math.random(), 0.85) * 76
      const dx = Math.cos(angle) * dist * 0.65
      const dy = Math.sin(angle) * dist

      const st = spark.style
      st.left = `${x.toFixed(1)}px`
      st.top = `${(topEdge + (Math.random() - 0.5) * 4).toFixed(1)}px`
      st.width = `${size.toFixed(1)}px`
      st.height = `${size.toFixed(1)}px`
      st.setProperty('--dx', `${dx.toFixed(1)}px`)
      st.setProperty('--dy', `${dy.toFixed(1)}px`)
      st.setProperty('--rot', `${((Math.random() - 0.5) * 140).toFixed(0)}deg`)
      st.setProperty('--peak', (0.68 + Math.random() * 0.32).toFixed(2))
      st.setProperty('--glow', `${(size * 2.4).toFixed(1)}px`)
      st.setProperty('--dur', `${(780 + Math.random() * 520).toFixed(0)}ms`)

      let cleaned = false
      let timerId = 0
      const cleanup = () => {
        if (cleaned) return
        cleaned = true
        if (timerId) {
          window.clearTimeout(timerId)
          sparkTimers.delete(timerId)
        }
        spark.remove()
      }
      spark.addEventListener('animationend', cleanup, { once: true })
      timerId = window.setTimeout(cleanup, SPARK_TTL_MS)
      sparkTimers.add(timerId)
      layer.appendChild(spark)
    }

    lastEmitAt = performance.now()
  }

  const onInput = (e: Event) => {
    if (!isComposerInput(e.target)) return
    setTyping(true)
    clearIdle()
    idleTimer = window.setTimeout(() => {
      idleTimer = undefined
      setTyping(false)
      deactivateHorizon()
    }, IDLE_MS)

    if (!isMotionAllowed() || document.hidden) return
    const now = performance.now()
    pendingBurst = Math.max(pendingBurst, resolveBurstCount(e))
    pendingTarget = e.target
    if (rafId === 0 && (lastEmitAt === 0 || now - lastEmitAt >= SPARK_THROTTLE_MS)) {
      rafId = window.requestAnimationFrame(emitSparks)
    }
  }

  const onFocusOut = (e: Event) => {
    if (!isComposerInput(e.target)) return
    // 失焦直接熄：光跟着人走，不留在空框上
    clearIdle()
    setTyping(false)
    deactivateHorizon()
  }

  document.addEventListener('input', onInput, true)
  document.addEventListener('focusout', onFocusOut, true)

  const dispose = () => {
    document.removeEventListener('input', onInput, true)
    document.removeEventListener('focusout', onFocusOut, true)
    clearIdle()
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    for (const id of sparkTimers) window.clearTimeout(id)
    sparkTimers.clear()
    pendingTarget = null
    pendingBurst = 0
    setTyping(false)
    const layer = document.getElementById(TYPING_SPARKS_ID)
    if (layer) {
      if (ownsLayer) layer.remove()
      else layer.replaceChildren()
    }
    if (disposeCurrent === dispose) disposeCurrent = undefined
  }
  disposeCurrent = dispose
  return dispose
}
