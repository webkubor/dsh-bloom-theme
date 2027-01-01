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
  style: 'peony' | 'willow' | 'ring'
  trail: [number, number][]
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
  trail: [number, number][]
}

interface Flash {
  x: number
  y: number
  r: number
  maxR: number
  life: number
  maxLife: number
  color: string
}

const PALETTES = [
  ['#ffe4a3', '#ffbe6b', '#fff6dc'],
  ['#ffa3be', '#ffd1df', '#ffe6b8'],
  ['#8ee6ff', '#cef4ff', '#ffe4a3'],
  ['#cbb6ff', '#eae0ff', '#ffb3cf'],
  ['#ffd18c', '#ff9678', '#fff0cc'],
] as const

const MAX_SPARKS = 520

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
  const flashes: Flash[] = []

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
    flashes.length = 0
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
    if (width <= 0 || height <= 0 || shells.length >= 6) return
    const sidebar = document.querySelector<HTMLElement>('[class*="_sidebarCol"]')
    const minX = sidebar ? Math.min(width * 0.35, sidebar.getBoundingClientRect().right + 48) : width * 0.08
    const span = Math.max(240, width - minX - 48)
    let tx = targetX
    if (tx === undefined) {
      const band = Math.random()
      // 落在主画布左上、右上和高空区域，避开侧栏与正中输入框
      if (band < 0.44) tx = minX + span * (0.06 + Math.random() * 0.28)
      else if (band < 0.88) tx = minX + span * (0.66 + Math.random() * 0.28)
      else tx = minX + span * (0.34 + Math.random() * 0.32)
    }
    const ty = targetY ?? height * (0.10 + Math.random() * 0.26)
    const startX = Math.max(minX, Math.min(width - 36, tx + (Math.random() - 0.5) * 90))
    const startY = height * (0.90 + Math.random() * 0.06)
    const flight = 32 + Math.random() * 14
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    const r = Math.random()
    const style: Shell['style'] = r < 0.46 ? 'peony' : r < 0.78 ? 'willow' : 'ring'
    shells.push({
      x: startX,
      y: startY,
      vx: (tx - startX) / flight,
      vy: (ty - startY) / flight - 0.5 * 0.042 * flight,
      targetY: ty,
      color: palette[0],
      style,
      trail: [],
    })
  }

  const burst = (shell: Shell) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    const room = Math.max(0, MAX_SPARKS - sparks.length)
    if (room < 16) return

    flashes.push({
      x: shell.x,
      y: shell.y,
      r: 8,
      maxR: shell.style === 'willow' ? 130 : 105,
      life: 0,
      maxLife: 24,
      color: palette[0],
    })

    if (shell.style === 'ring') {
      const outerCount = Math.min(44, Math.floor(room * 0.65))
      const innerCount = Math.min(24, room - outerCount)
      for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.05
        const sp = 3.4 + Math.random() * 0.6
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 62 + Math.random() * 24,
          size: 1.9 + Math.random() * 0.8,
          color: palette[i % 2], gravity: 0.026, drag: 0.968, twinkle: true, trail: [],
        })
      }
      for (let i = 0; i < innerCount; i++) {
        const a = (i / innerCount) * Math.PI * 2
        const sp = 1.85 + Math.random() * 0.4
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 48 + Math.random() * 18,
          size: 1.5 + Math.random() * 0.6,
          color: palette[2], gravity: 0.022, drag: 0.97, twinkle: false, trail: [],
        })
      }
      return
    }

    const isWillow = shell.style === 'willow'
    const count = Math.min(isWillow ? 72 : 84, room)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = (isWillow ? 1.8 : 2.1) + Math.random() * (isWillow ? 3.5 : 4.2)
      sparks.push({
        x: shell.x, y: shell.y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0,
        maxLife: (isWillow ? 96 : 70) + Math.random() * 34,
        size: isWillow ? 1.6 + Math.random() * 0.8 : 1.8 + Math.random() * 1.1,
        color: isWillow ? (i % 4 === 0 ? '#fff6dc' : '#ffd98e') : palette[i % palette.length],
        gravity: isWillow ? 0.044 : 0.028,
        drag: isWillow ? 0.968 : 0.971,
        twinkle: !isWillow && i % 2 === 0,
        trail: [],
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
      if (Math.random() < 0.48) spawnShell()
      nextLaunchAt = ts + 950 + Math.random() * 950
    }

    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'

    // 柔光绽放光晕（模拟真实夜空烟花照亮夜气）
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i]
      f.life += dt
      if (f.life >= f.maxLife) {
        flashes.splice(i, 1)
        continue
      }
      const t = f.life / f.maxLife
      const r = f.r + (f.maxR - f.r) * (1 - Math.pow(1 - t, 3))
      const alpha = (1 - t) * (1 - t) * 0.14
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r)
      g.addColorStop(0, f.color)
      g.addColorStop(0.22, f.color)
      g.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.globalAlpha = alpha
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(f.x, f.y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i]
      s.trail.push([s.x, s.y])
      if (s.trail.length > 8) s.trail.shift()
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vy += 0.042 * dt

      for (let j = 1; j < s.trail.length; j++) {
        const frac = j / s.trail.length
        ctx.strokeStyle = s.color
        ctx.globalAlpha = frac * 0.48
        ctx.lineWidth = 0.7 + frac * 1.1
        ctx.beginPath()
        ctx.moveTo(s.trail[j - 1][0], s.trail[j - 1][1])
        ctx.lineTo(s.trail[j][0], s.trail[j][1])
        ctx.stroke()
      }

      ctx.fillStyle = '#fff9e6'
      ctx.globalAlpha = 0.85
      ctx.beginPath()
      ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2)
      ctx.fill()

      if (s.vy >= -0.35 || s.y <= s.targetY) {
        shells.splice(i, 1)
        burst(s)
      }
    }

    ctx.lineCap = 'round'
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]
      p.trail.push([p.x, p.y])
      if (p.trail.length > 7) p.trail.shift()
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
      const flicker = p.twinkle && ratio < 0.55 ? 0.45 + 0.55 * Math.sin(p.life * 1.25) : 1
      const alpha = Math.max(0, Math.pow(ratio, 1.45) * 0.86 * flicker)

      // 丝滑渐隐弧形拖尾
      for (let j = 1; j < p.trail.length; j++) {
        const frac = j / p.trail.length
        ctx.strokeStyle = p.color
        ctx.globalAlpha = alpha * frac * 0.52
        ctx.lineWidth = Math.max(0.5, p.size * frac * 0.82)
        ctx.beginPath()
        ctx.moveTo(p.trail[j - 1][0], p.trail[j - 1][1])
        ctx.lineTo(p.trail[j][0], p.trail[j][1])
        ctx.stroke()
      }

      // 柔和外晕 + 明亮星核
      ctx.fillStyle = p.color
      ctx.globalAlpha = alpha * 0.24
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 2.4 * (0.5 + 0.5 * ratio), 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = ratio > 0.72 ? '#fffaf0' : p.color
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * (0.42 + 0.58 * ratio), 0, Math.PI * 2)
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
    document.getElementById(FIREWORKS_ID)?.remove()
    if (disposeFireworks === dispose) disposeFireworks = undefined
  }
  disposeFireworks = dispose
  return dispose
}
