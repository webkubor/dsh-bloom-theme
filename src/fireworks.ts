/**
 * 暗色氛围「满城烟火」：低干扰夜空烟花画布。
 * 仅在深色 + data-bloom-ambience-dark="fireworks" + 允许动效且页面可见时运行；
 * 切走或隐藏时立刻停帧并释放画布显存。
 */
import { subscribeDomMutations } from './dom-observer.js'

export const FIREWORKS_ID = 'dsh-bloom-fireworks'

interface Shell {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  color: string
  style: 'chrysanthemum' | 'willow' | 'ring'
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
  gravity: number
  drag: number
  twinkle: boolean
}

const PALETTES = [
  ['#ffd97d', '#ffb35c', '#fff0c2'],
  ['#ff8fa8', '#ffc2d1', '#ffe5a8'],
  ['#7ee8cc', '#a4f4e4', '#ffd97d'],
  ['#c4a8ff', '#e0cfff', '#ff9ec2'],
  ['#7cc4ff', '#b5e0ff', '#ffe29a'],
] as const

const MAX_SPARKS = 260

let disposeFireworks: (() => void) | undefined

function isFireworksActive(): boolean {
  const body = document.body
  if (!body) return false
  return body.hasAttribute('data-ds-dark-theme') && body.dataset.bloomAmbienceDark === 'fireworks'
}

function isMotionAllowed(): boolean {
  const body = document.body
  if (body?.getAttribute('data-bloom-motion') === 'off' || body?.getAttribute('data-bloom-motion') === 'reduced') {
    return false
  }
  return !(typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}

export function buildFireworksLayer(doc: Document): HTMLElement {
  const wrap = doc.createElement('div')
  wrap.id = FIREWORKS_ID
  wrap.className = 'dsh-bloom-fireworks'
  wrap.setAttribute('aria-hidden', 'true')
  const canvas = doc.createElement('canvas')
  canvas.className = 'dsh-bloom-fireworks-canvas'
  wrap.appendChild(canvas)
  return wrap
}

export function initFireworks(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeFireworks?.()

  let disposed = false
  let rafId = 0
  let lastTs = 0
  let nextLaunchAt = 0
  let width = 0
  let height = 0
  let dpr = 1
  const shells: Shell[] = []
  const sparks: Spark[] = []

  const getCanvas = (): HTMLCanvasElement | null => {
    const existing = document.querySelector<HTMLCanvasElement>(`#${FIREWORKS_ID} canvas`)
    if (existing) return existing
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const layer = buildFireworksLayer(document)
    host.appendChild(layer)
    return layer.querySelector('canvas')
  }

  const releaseCanvas = () => {
    const cv = document.querySelector<HTMLCanvasElement>(`#${FIREWORKS_ID} canvas`)
    if (cv) {
      cv.width = 0
      cv.height = 0
    }
    width = 0
    height = 0
    shells.length = 0
    sparks.length = 0
  }

  const resizeCanvas = (cv: HTMLCanvasElement) => {
    const w = Math.max(320, window.innerWidth)
    const h = Math.max(240, window.innerHeight)
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5)
    if (w === width && h === height && nextDpr === dpr && cv.width > 0) return
    width = w
    height = h
    dpr = nextDpr
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
  }

  const spawnShell = (targetX?: number, targetY?: number) => {
    if (width <= 0 || height <= 0 || shells.length >= 4) return
    // 优先落在左右两侧与上部夜空，避开正文正中央
    let tx = targetX
    if (tx === undefined) {
      const band = Math.random()
      if (band < 0.42) tx = width * (0.08 + Math.random() * 0.24)
      else if (band < 0.84) tx = width * (0.68 + Math.random() * 0.24)
      else tx = width * (0.32 + Math.random() * 0.36)
    }
    const ty = targetY ?? height * (0.14 + Math.random() * 0.34)
    const startX = tx + (Math.random() - 0.5) * 90
    const startY = height * (0.86 + Math.random() * 0.1)
    const flight = 34 + Math.random() * 14
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    const r = Math.random()
    const style: Shell['style'] = r < 0.48 ? 'chrysanthemum' : r < 0.78 ? 'willow' : 'ring'
    shells.push({
      x: startX,
      y: startY,
      vx: (tx - startX) / flight,
      vy: (ty - startY) / flight - 0.5 * 0.045 * flight,
      targetY: ty,
      color: palette[0],
      style,
    })
  }

  const burst = (shell: Shell) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    const room = Math.max(0, MAX_SPARKS - sparks.length)
    if (room < 12) return

    if (shell.style === 'ring') {
      const outerCount = Math.min(34, Math.floor(room * 0.65))
      const innerCount = Math.min(18, room - outerCount)
      for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.08
        const sp = 2.6 + Math.random() * 0.55
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 54 + Math.random() * 24,
          size: 1.7 + Math.random() * 0.9,
          color: palette[0], gravity: 0.032, drag: 0.972, twinkle: true,
        })
      }
      for (let i = 0; i < innerCount; i++) {
        const a = (i / innerCount) * Math.PI * 2
        const sp = 1.45 + Math.random() * 0.3
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 44 + Math.random() * 18,
          size: 1.4 + Math.random() * 0.6,
          color: palette[1], gravity: 0.028, drag: 0.974, twinkle: false,
        })
      }
      return
    }

    const isWillow = shell.style === 'willow'
    const count = Math.min(isWillow ? 40 : 48, room)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = (isWillow ? 1.2 : 1.4) + Math.random() * (isWillow ? 2.1 : 2.8)
      sparks.push({
        x: shell.x, y: shell.y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0,
        maxLife: (isWillow ? 72 : 52) + Math.random() * 28,
        size: isWillow ? 1.35 + Math.random() * 0.65 : 1.5 + Math.random() * 1.1,
        color: isWillow ? '#ffd97d' : palette[i % palette.length],
        gravity: isWillow ? 0.048 : 0.034,
        drag: isWillow ? 0.968 : 0.973,
        twinkle: !isWillow && i % 3 === 0,
      })
    }
  }

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  const frame = (ts: number) => {
    rafId = 0
    if (disposed || document.hidden || !isFireworksActive() || !isMotionAllowed()) {
      releaseCanvas()
      return
    }
    const cv = getCanvas()
    if (!cv) return
    resizeCanvas(cv)
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const dt = lastTs ? Math.min(2.2, (ts - lastTs) / 16.67) : 1
    lastTs = ts

    if (ts >= nextLaunchAt) {
      spawnShell()
      if (Math.random() < 0.28) spawnShell()
      nextLaunchAt = ts + 1700 + Math.random() * 1700
    }

    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // 透明拖尾擦除，不覆盖底层主题渐变
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)'
    ctx.fillRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'

    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i]
      const px = s.x
      const py = s.y
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vy += 0.045 * dt

      ctx.strokeStyle = s.color
      ctx.globalAlpha = 0.72
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(s.x, s.y)
      ctx.stroke()

      ctx.fillStyle = '#fff8df'
      ctx.globalAlpha = 0.92
      ctx.beginPath()
      ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2)
      ctx.fill()

      if (s.vy >= -0.35 || s.y <= s.targetY) {
        shells.splice(i, 1)
        burst(s)
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]
      const px = p.x
      const py = p.y
      p.life += dt
      if (p.life >= p.maxLife) {
        sparks.splice(i, 1)
        continue
      }
      p.vx *= Math.pow(p.drag, dt)
      p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt
      p.x += p.vx * dt
      p.y += p.vy * dt

      const ratio = 1 - p.life / p.maxLife
      const flicker = p.twinkle ? 0.65 + 0.35 * Math.sin(p.life * 0.85) : 1
      const alpha = Math.max(0, ratio * ratio * 0.88 * flicker)

      ctx.strokeStyle = p.color
      ctx.globalAlpha = alpha * 0.65
      ctx.lineWidth = Math.max(0.7, p.size * 0.75)
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()

      ctx.fillStyle = p.color
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * (0.45 + 0.55 * ratio), 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
    rafId = requestAnimationFrame(frame)
  }

  const sync = () => {
    if (disposed) return
    if (document.hidden || !isFireworksActive() || !isMotionAllowed()) {
      stop()
      releaseCanvas()
      return
    }
    if (!rafId) {
      lastTs = 0
      nextLaunchAt = performance.now() + 260
      rafId = requestAnimationFrame(frame)
    }
  }

  const onResize = () => {
    const cv = document.querySelector<HTMLCanvasElement>(`#${FIREWORKS_ID} canvas`)
    if (cv && isFireworksActive()) resizeCanvas(cv)
  }

  const onPointerDown = (e: PointerEvent) => {
    if (disposed || e.button !== 0 || !isFireworksActive() || !isMotionAllowed()) return
    const target = e.target as HTMLElement | null
    if (target?.closest('button, a, input, textarea, select, [contenteditable], .dsh-bloom-menu, .dsh-bloom-detail, [role="dialog"]')) return
    spawnShell(e.clientX, Math.min(e.clientY, height * 0.65))
  }

  const stopObserver = subscribeDomMutations((records) => {
    for (const r of records) {
      if (r.type === 'attributes') {
        const a = r.attributeName
        if (a === 'data-ds-dark-theme' || a === 'data-bloom-ambience-dark' || a === 'data-bloom-motion') {
          sync()
          return
        }
      }
    }
  })

  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('visibilitychange', sync)
  sync()

  const dispose = () => {
    disposed = true
    stop()
    stopObserver()
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('visibilitychange', sync)
    releaseCanvas()
    if (disposeFireworks === dispose) disposeFireworks = undefined
  }
  disposeFireworks = dispose
  return dispose
}
