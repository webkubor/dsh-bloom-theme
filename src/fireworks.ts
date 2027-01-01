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
  ['#ffe066', '#ff9f1c', '#fff4cc', '#ffbf69'],
  ['#ff5c8a', '#ff99b6', '#ffd166', '#ffe6f0'],
  ['#4cc9f0', '#72efdd', '#ffd166', '#c8f7ff'],
  ['#c77dff', '#f72585', '#ffbe0b', '#e8d5ff'],
  ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff'],
  ['#ff8fa3', '#ffb703', '#fb8500', '#fff0c2'],
] as const

const MAX_SPARKS = 680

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
    if (width <= 0 || height <= 0 || shells.length >= 7) return
    let tx = targetX
    if (tx === undefined) {
      const band = Math.random()
      if (band < 0.36) tx = width * (0.06 + Math.random() * 0.28)
      else if (band < 0.72) tx = width * (0.66 + Math.random() * 0.28)
      else tx = width * (0.28 + Math.random() * 0.44)
    }
    const ty = targetY ?? height * (0.10 + Math.random() * 0.42)
    const startX = tx + (Math.random() - 0.5) * 140
    const startY = height * (0.88 + Math.random() * 0.1)
    const flight = 28 + Math.random() * 14
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    const r = Math.random()
    const style: Shell['style'] = r < 0.45 ? 'chrysanthemum' : r < 0.75 ? 'willow' : 'ring'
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
    if (room < 16) return

    if (shell.style === 'ring') {
      const outerCount = Math.min(56, Math.floor(room * 0.65))
      const innerCount = Math.min(32, room - outerCount)
      for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.06
        const sp = 4.2 + Math.random() * 1.1
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 62 + Math.random() * 28,
          size: 2.2 + Math.random() * 1.2,
          color: palette[i % 2], gravity: 0.032, drag: 0.974, twinkle: true,
        })
      }
      for (let i = 0; i < innerCount; i++) {
        const a = (i / innerCount) * Math.PI * 2
        const sp = 2.3 + Math.random() * 0.6
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 50 + Math.random() * 20,
          size: 1.8 + Math.random() * 0.9,
          color: palette[2] ?? palette[1], gravity: 0.028, drag: 0.975, twinkle: false,
        })
      }
      return
    }

    const isWillow = shell.style === 'willow'
    const count = Math.min(isWillow ? 76 : 92, room)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = (isWillow ? 2.0 : 2.2) + Math.random() * (isWillow ? 3.8 : 4.8)
      sparks.push({
        x: shell.x, y: shell.y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0,
        maxLife: (isWillow ? 84 : 62) + Math.random() * 34,
        size: isWillow ? 1.8 + Math.random() * 1.0 : 2.0 + Math.random() * 1.5,
        color: isWillow ? (i % 4 === 0 ? '#fff4cc' : '#ffd166') : palette[i % palette.length],
        gravity: isWillow ? 0.048 : 0.032,
        drag: isWillow ? 0.971 : 0.975,
        twinkle: !isWillow && i % 2 === 0,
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
      if (Math.random() < 0.58) spawnShell()
      if (Math.random() < 0.24) spawnShell()
      nextLaunchAt = ts + 650 + Math.random() * 750
    }

    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // 透明拖尾擦除，不覆盖底层主题渐变
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = 'rgba(0, 0, 0, 0.11)'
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
