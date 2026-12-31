/**
 * 输入时的呼吸光、顶沿微光天际线与细雪星辉（单 Canvas 粒子引擎）。
 *
 * 做法：
 *   1. 在捕获阶段监听 composer 输入框，有输入时给 <body> 打上 data-bloom-typing="true"，
 *      停手 900ms 或失焦后撤掉。
 *   2. 粒子渲染统一走 #dsh-bloom-typing-sparks 内的单个 <canvas>，零 DOM 节点插删、
 *      零样式重算、零 setTimeout 定时器；有活跃粒子时按单条 rAF 渲染，归零立即停帧。
 *   3. 输入框光晕靠自定义属性转动，浏览器每帧都要在主线程重算样式；DSH 一打开就聚焦
 *      输入框，它就永远不停。所以没动静一段时间后打上 data-bloom-halo-rest 让它原地停住。
 */

import { isLiveTurnActive, isMotionAllowed, readEdgeGlowEnabled, readFrostEnabled } from './dom.js'
import { resolveSeason, type Season } from './season.js'

const TYPING_ATTR = 'data-bloom-typing'
export const TYPING_SPARKS_ID = 'dsh-bloom-typing-sparks'
const CANVAS_CLASS = 'dsh-bloom-typing-canvas'
const IDLE_MS = 900
const HALO_REST_ATTR = 'data-bloom-halo-rest'
/** 光晕在聚焦或输入后转两圈，之后停在原地（#158）。 */
const HALO_ACTIVE_MS = 15000
const SPARK_THROTTLE_MS = 32
const LIVE_TURN_FRAME_MS = 66
const LIVE_TURN_CHECK_MS = 250
const IME_DUP_WINDOW_MS = 40
const CLEAR_BURST_COUNT = 14
const MAX_ACTIVE_SPARKS = 96
const SPRITE_SIZE = 24
const MAX_SPRITE_CACHE = 16

const SEASON_SPARKS: Record<Season, { dark: readonly string[]; light: readonly string[] }> = {
  winter: {
    dark: ['rgba(244, 249, 255, 0.96)', '#cde6ff', '#a7d4ff'],
    light: ['#5a9fd4', '#8cc2eb'],
  },
  spring: {
    dark: ['rgba(232, 255, 246, 0.94)', '#8de2c6', '#64c8a8'],
    light: ['#2f9b78', '#5dc2a0'],
  },
  summer: {
    dark: ['rgba(255, 248, 224, 0.95)', '#ffd978', '#84d2ff'],
    light: ['#d89b28', '#4ea9e8'],
  },
  autumn: {
    dark: ['rgba(255, 238, 212, 0.94)', '#f5b864', '#e58f48'],
    light: ['#c97b24', '#e09b44'],
  },
}

interface SnowMote {
  x: number
  y: number
  size: number
  dx: number
  rise: number
  fall: number
  sway: number
  peak: number
  glow: number
  birth: number
  dur: number
  color: string
}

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
  if (on) body.setAttribute(TYPING_ATTR, 'true')
  else body.removeAttribute(TYPING_ATTR)
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v
}

function estimateCaretX(target: HTMLElement, cardRect: DOMRect): number {
  if (target instanceof HTMLTextAreaElement || target instanceof HTMLInputElement) {
    const len = target.value.length
    const pos = target.selectionStart ?? len
    const ratio = len > 0 ? clamp(pos / Math.max(len, 28), 0.08, 0.92) : 0.16
    return cardRect.left + cardRect.width * ratio
  }
  const sel = window.getSelection()
  if (sel && sel.rangeCount > 0 && target.contains(sel.anchorNode)) {
    const rect = sel.getRangeAt(0).getBoundingClientRect()
    if (rect.left > 0) return clamp(rect.left, cardRect.left + 12, cardRect.right - 12)
  }
  return cardRect.left + cardRect.width * (0.2 + Math.random() * 0.6)
}

function readInputLength(el: HTMLElement): number {
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value.length
  return (el.textContent ?? '').trim().length
}

function resolveBurstCount(e: Event): number {
  if (e.type === 'compositionend') {
    const text = (e as CompositionEvent).data ?? ''
    return Math.min(18, 7 + Math.ceil(text.length * 0.35))
  }
  if (!(e instanceof InputEvent)) return 7
  const text = e.data ?? ''
  if (text.length > 1) return Math.min(18, 7 + Math.ceil(text.length * 0.35))
  if (e.inputType.startsWith('delete')) return 4
  return 7 + Math.floor(Math.random() * 4)
}

function sampleSparkPalette(): { key: string; season: Season | null; colors: string[] } {
  const body = document.body
  if (!body) return { key: 'fallback', season: null, colors: ['#ffffff', '#9dc2ff', '#9fe0d6'] }
  const dark = body.hasAttribute('data-ds-dark-theme')
  const style = getComputedStyle(body)
  const accent = style.getPropertyValue('--bloom-accent').trim() || '#6b8f71'
  const m1 = style.getPropertyValue('--bloom-motion-1').trim() || accent
  const m2 = style.getPropertyValue('--bloom-motion-2').trim() || accent
  const frostOn = readFrostEnabled()
  if (frostOn) {
    const season = resolveSeason()
    const tones = dark ? SEASON_SPARKS[season].dark : SEASON_SPARKS[season].light
    const colors = dark ? [...tones, m1] : [...tones, m1, accent]
    return { key: `${dark ? 'd' : 'l'}:${season}:${accent}:${m1}`, season, colors }
  }
  const colors = dark ? ['rgba(255, 255, 255, 0.95)', m1, m2, accent] : [m1, m2, accent, m1]
  return { key: `${dark ? 'd' : 'l'}:off:${accent}:${m1}:${m2}`, season: null, colors }
}

function bakeMoteSprite(color: string): HTMLCanvasElement | null {
  const c = document.createElement('canvas')
  c.width = SPRITE_SIZE
  c.height = SPRITE_SIZE
  const sctx = c.getContext('2d')
  if (!sctx || typeof sctx.createRadialGradient !== 'function') return null
  const half = SPRITE_SIZE / 2
  const g = sctx.createRadialGradient(half, half, 0, half, half, half)
  g.addColorStop(0, color)
  g.addColorStop(0.34, color)
  g.addColorStop(0.62, 'rgba(255, 255, 255, 0)')
  g.addColorStop(1, 'rgba(255, 255, 255, 0)')
  sctx.fillStyle = g
  sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE)
  return c
}

/**
 * 装上监听，返回卸载函数。
 * 重复调用先卸载上一份；调用方把返回值交给 ctx.effect 即可随插件回收。
 */
export function initTypingGlow(): () => void {
  if (typeof document === 'undefined') return () => {}
  disposeCurrent?.()

  let idleTimer: number | undefined
  let haloTimer: number | undefined
  let emitRafId = 0
  let animRafId = 0
  let lastEmitAt = 0
  let lastPaintAt = 0
  let lastImeCommitAt = 0
  let liveTurnAt = 0
  let liveTurn = false
  let winBlurred = false
  let pendingBurst = 0
  let pendingWideBurst = false
  let pendingTarget: HTMLElement | null = null
  let toneSeq = 0
  let ownsLayer = false
  let paletteFastKey = ''
  let paletteKey = ''
  let paletteSeason: Season | null = null
  let paletteCache: string[] = []
  let paletteAt = 0
  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let canvasW = 0
  let canvasH = 0
  let canvasDpr = 1
  const inputLengths = new WeakMap<HTMLElement, number>()
  const spriteCache = new Map<string, HTMLCanvasElement | null>()
  const motes: SnowMote[] = []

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

  const ensureCanvas = (layer: HTMLElement): HTMLCanvasElement => {
    if (!canvas || !canvas.isConnected || canvas.parentElement !== layer) {
      const existing = layer.querySelector<HTMLCanvasElement>(`canvas.${CANVAS_CLASS}`)
      canvas = existing ?? document.createElement('canvas')
      canvas.className = CANVAS_CLASS
      if (!canvas.parentElement) layer.appendChild(canvas)
      ctx = canvas.getContext('2d')
      canvasW = 0
      canvasH = 0
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = window.innerWidth
    const h = window.innerHeight
    if (w !== canvasW || h !== canvasH || dpr !== canvasDpr) {
      canvasW = w
      canvasH = h
      canvasDpr = dpr
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
    }
    return canvas
  }

  const syncCountAttr = () => {
    if (canvas) canvas.dataset.sparkCount = String(motes.length)
  }

  const stopAnim = () => {
    if (animRafId !== 0) {
      window.cancelAnimationFrame(animRafId)
      animRafId = 0
    }
    if (ctx && canvasW > 0 && canvasH > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas!.width, canvas!.height)
    }
    syncCountAttr()
  }

  const getSprite = (color: string): HTMLCanvasElement | null => {
    if (spriteCache.has(color)) return spriteCache.get(color) ?? null
    if (spriteCache.size >= MAX_SPRITE_CACHE) spriteCache.clear()
    const sprite = bakeMoteSprite(color)
    spriteCache.set(color, sprite)
    return sprite
  }

  const renderFrame = (now: number) => {
    animRafId = 0
    if (!ctx || !canvas || !canvas.isConnected || motes.length === 0 || !isMotionAllowed() || document.hidden || winBlurred) {
      motes.length = 0
      stopAnim()
      return
    }
    if (now - liveTurnAt >= LIVE_TURN_CHECK_MS) {
      liveTurnAt = now
      liveTurn = isLiveTurnActive()
    }
    if (liveTurn && lastPaintAt > 0 && now - lastPaintAt < LIVE_TURN_FRAME_MS) {
      animRafId = window.requestAnimationFrame(renderFrame)
      return
    }
    lastPaintAt = now

    ctx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0)
    ctx.clearRect(0, 0, canvasW, canvasH)

    const canDrawImage = typeof ctx.drawImage === 'function'
    let write = 0
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i]
      const t = (now - m.birth) / m.dur
      if (t >= 1) continue
      motes[write++] = m

      let alpha: number
      let scale: number
      let offX: number
      let offY: number
      if (t < 0.16) {
        const p = t / 0.16
        const ease = 1 - Math.pow(1 - p, 2)
        alpha = m.peak * ease
        scale = 0.45 + 0.55 * ease
        offX = m.dx * 0.3 * ease
        offY = m.rise * ease
      } else if (t < 0.58) {
        const p = (t - 0.16) / 0.42
        const ease = p * (2 - p)
        alpha = m.peak * (1 - 0.22 * ease)
        scale = 1 - 0.06 * ease
        offX = m.dx * (0.3 + 0.38 * ease) + m.sway * ease
        offY = m.rise * (1 - 0.7 * ease) + m.fall * 0.48 * ease
      } else {
        const p = (t - 0.58) / 0.42
        const ease = 1 - Math.pow(1 - p, 2)
        alpha = m.peak * 0.78 * (1 - ease)
        scale = 0.94 - 0.44 * ease
        offX = m.dx * (0.68 + 0.32 * ease) + m.sway * (1 + 0.4 * ease)
        offY = m.rise * 0.3 * (1 - ease) + m.fall * (0.48 + 0.52 * ease)
      }

      if (alpha <= 0.01) continue
      const px = m.x + offX
      const py = m.y + offY
      const r = Math.max(0.45, (m.size * scale) * 0.5)
      const sprite = canDrawImage ? getSprite(m.color) : null

      if (sprite) {
        const drawR = r + m.glow * 0.55
        ctx.globalAlpha = alpha
        ctx.drawImage(sprite, px - drawR, py - drawR, drawR * 2, drawR * 2)
      } else {
        ctx.globalAlpha = alpha * 0.35
        ctx.fillStyle = m.color
        ctx.beginPath()
        ctx.arc(px, py, r + m.glow * 0.45, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    motes.length = write
    ctx.globalAlpha = 1
    syncCountAttr()

    if (motes.length > 0) {
      animRafId = window.requestAnimationFrame(renderFrame)
    } else {
      lastPaintAt = 0
      stopAnim()
    }
  }

  const emitSparks = () => {
    emitRafId = 0
    const target = pendingTarget
    const count = pendingBurst
    const wideBurst = pendingWideBurst
    pendingTarget = null
    pendingBurst = 0
    pendingWideBurst = false

    if (!target || !target.isConnected || count <= 0) return
    if (!isMotionAllowed() || document.hidden || winBlurred) return

    // ── Measure 阶段（零 DOM 写入）───────────────────────────────────────
    const composer = target.closest<HTMLElement>('[class*="_composer"]')
    const card = composer?.querySelector<HTMLElement>('div[class*="_card"]') ?? composer ?? target
    const cardRect = card.getBoundingClientRect()
    if (cardRect.width <= 0 || cardRect.height <= 0) return
    const topEdge = cardRect.top
    const caretX = estimateCaretX(target, cardRect)

    // ── Mutate 阶段 ──────────────────────────────────────────────────────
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

    const cv = ensureCanvas(layer)
    const now = performance.now()
    const body = document.body
    const fastKey = `${body?.hasAttribute('data-ds-dark-theme') ? 'd' : 'l'}:${readFrostEnabled() ? resolveSeason() : 'off'}`
    if (paletteCache.length === 0 || fastKey !== paletteFastKey || now - paletteAt > 400) {
      const next = sampleSparkPalette()
      paletteFastKey = fastKey
      if (next.key !== paletteKey) {
        paletteKey = next.key
        paletteSeason = next.season
        paletteCache = next.colors
        spriteCache.clear()
      }
      paletteAt = now
    }
    if (paletteSeason) cv.dataset.season = paletteSeason
    else delete cv.dataset.season

    const overflow = motes.length + count - MAX_ACTIVE_SPARKS
    if (overflow > 0) motes.splice(0, Math.min(overflow, motes.length))

    const focusCount = wideBurst ? 0 : Math.ceil(count * 0.42)
    for (let i = 0; i < count; i++) {
      const x = i < focusCount
        ? clamp(caretX + (Math.random() - 0.5) * 110, cardRect.left + 8, cardRect.right - 8)
        : cardRect.left + (0.02 + Math.random() * 0.96) * cardRect.width

      const size = Math.random() < 0.2
        ? 1.9 + Math.random() * 0.7
        : 0.9 + Math.random() * 0.9

      const spawnLift = wideBurst
        ? 2 + Math.random() * 24
        : 4 + Math.pow(Math.random(), 0.9) * 44
      const tone = toneSeq++ % paletteCache.length

      motes.push({
        x,
        y: topEdge - spawnLift,
        size,
        dx: (Math.random() - 0.5) * (wideBurst ? 26 : 16),
        rise: -(3 + Math.random() * 10),
        fall: (wideBurst ? 22 : 16) + Math.random() * 28,
        sway: (Math.random() - 0.5) * 18,
        peak: 0.48 + Math.random() * 0.46,
        glow: size * 1.4,
        birth: now,
        dur: 1400 + Math.random() * 900,
        color: paletteCache[tone] ?? '#ffffff',
      })
    }

    syncCountAttr()
    lastEmitAt = now
    if (animRafId === 0 && motes.length > 0) {
      lastPaintAt = 0
      animRafId = window.requestAnimationFrame(renderFrame)
    }
  }

  const wakeHalo = () => {
    window.clearTimeout(haloTimer)
    document.body?.removeAttribute(HALO_REST_ATTR)
    haloTimer = window.setTimeout(() => document.body?.setAttribute(HALO_REST_ATTR, ''), HALO_ACTIVE_MS)
  }

  const onFocusIn = (e: Event) => {
    if (isComposerInput(e.target)) wakeHalo()
  }

  const queueSparks = (target: HTMLElement, count: number, wide = false) => {
    if (!isMotionAllowed() || document.hidden || winBlurred) return
    const now = performance.now()
    pendingBurst = Math.max(pendingBurst, count)
    if (wide) pendingWideBurst = true
    pendingTarget = target
    if (emitRafId === 0 && (wide || lastEmitAt === 0 || now - lastEmitAt >= SPARK_THROTTLE_MS)) {
      emitRafId = window.requestAnimationFrame(emitSparks)
    }
  }

  const onInput = (e: Event) => {
    if (!isComposerInput(e.target)) return
    wakeHalo()
    if (!readEdgeGlowEnabled()) return
    const isComposing = e instanceof InputEvent && (e.isComposing || e.inputType === 'insertCompositionText')
    setTyping(true)
    clearIdle()
    idleTimer = window.setTimeout(() => {
      idleTimer = undefined
      setTyping(false)
      deactivateHorizon()
    }, IDLE_MS)

    if (isComposing) return
    const now = performance.now()
    const prevLen = inputLengths.get(e.target) ?? 0
    const nextLen = readInputLength(e.target)
    inputLengths.set(e.target, nextLen)

    if (prevLen >= 2 && nextLen === 0) {
      queueSparks(e.target, CLEAR_BURST_COUNT, true)
      return
    }
    if (lastImeCommitAt > 0 && now - lastImeCommitAt < IME_DUP_WINDOW_MS) return
    queueSparks(e.target, resolveBurstCount(e))
  }

  const onCompositionEnd = (e: Event) => {
    if (!isComposerInput(e.target)) return
    const data = (e as CompositionEvent).data ?? ''
    if (!data.trim()) return
    wakeHalo()
    if (!readEdgeGlowEnabled()) return
    lastImeCommitAt = performance.now()
    inputLengths.set(e.target, readInputLength(e.target))
    setTyping(true)
    clearIdle()
    idleTimer = window.setTimeout(() => {
      idleTimer = undefined
      setTyping(false)
      deactivateHorizon()
    }, IDLE_MS)
    queueSparks(e.target, resolveBurstCount(e))
  }

  const onFocusOut = (e: Event) => {
    if (!isComposerInput(e.target)) return
    clearIdle()
    setTyping(false)
    deactivateHorizon()
  }

  const onWinBlur = () => {
    winBlurred = true
    clearIdle()
    setTyping(false)
    deactivateHorizon()
    if (emitRafId !== 0) {
      window.cancelAnimationFrame(emitRafId)
      emitRafId = 0
    }
    motes.length = 0
    stopAnim()
  }

  const onWinFocus = () => {
    winBlurred = false
  }

  document.addEventListener('input', onInput, true)
  document.addEventListener('compositionend', onCompositionEnd, true)
  document.addEventListener('focusout', onFocusOut, true)
  document.addEventListener('focusin', onFocusIn, true)
  window.addEventListener('blur', onWinBlur)
  window.addEventListener('focus', onWinFocus)
  wakeHalo()

  const dispose = () => {
    document.removeEventListener('input', onInput, true)
    document.removeEventListener('compositionend', onCompositionEnd, true)
    document.removeEventListener('focusout', onFocusOut, true)
    document.removeEventListener('focusin', onFocusIn, true)
    window.removeEventListener('blur', onWinBlur)
    window.removeEventListener('focus', onWinFocus)
    window.clearTimeout(haloTimer)
    document.body?.removeAttribute(HALO_REST_ATTR)
    clearIdle()
    if (emitRafId !== 0) {
      window.cancelAnimationFrame(emitRafId)
      emitRafId = 0
    }
    motes.length = 0
    spriteCache.clear()
    stopAnim()
    pendingTarget = null
    pendingBurst = 0
    pendingWideBurst = false
    canvas = null
    ctx = null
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
