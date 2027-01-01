/**
 * 暗色氛围「满城烟火」：低干扰夜空烟花画布。
 * 仅在深色 + data-bloom-ambience-dark="fireworks" + 允许动效且页面可见时运行；
 * 切走或隐藏时立刻停帧并释放画布显存。
 */
import { subscribeDomMutations } from './dom-observer.js'
import { readMotion } from './dom.js'
import { isGlassOff } from './glass.js'

export const FIREWORKS_ID = 'dsh-bloom-fireworks'

type RGB = readonly [number, number, number]

interface Shell {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  color: string
  scale: number
  style: 'peony' | 'willow' | 'ring' | 'double'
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
  c0: RGB
  c1: RGB
  c2: RGB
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

// 鲜明夜空色变组合：[炸开初色, 绽放主色, 尾段变色]（紫/粉/橙/红/金/青）
const COLOR_SHIFTS: readonly (readonly [RGB, RGB, RGB, string])[] = [
  [[255, 245, 210], [255, 64, 129], [192, 72, 255], '#ff4081'],   // 炽白 → 烈粉 → 霓虹紫
  [[255, 244, 200], [186, 85, 255], [255, 92, 168], '#ba55ff'],   // 炽白 → 电光紫 → 樱桃粉
  [[255, 248, 215], [255, 118, 36], [255, 42, 76], '#ff7624'],    // 炽白 → 炽橙 → 烈焰红
  [[255, 240, 210], [255, 48, 79], [255, 186, 48], '#ff304f'],    // 炽白 → 朱红 → 鎏金橙
  [[255, 252, 224], [255, 204, 51], [255, 112, 67], '#ffcc33'],   // 炽白 → 亮金 → 晚霞橙
  [[232, 255, 255], [56, 228, 255], [168, 92, 255], '#38e4ff'],   // 冰白 → 霓青 → 幻紫
  [[255, 238, 248], [255, 88, 178], [255, 184, 77], '#ff58b2'],   // 粉白 → 玫粉 → 暖金
]

function sampleShift(c0: RGB, c1: RGB, c2: RGB, progress: number): string {
  // progress: 0(刚炸开) → 0.32(主色最鲜明) → 1(尾段色变)
  let r: number, g: number, b: number
  if (progress < 0.32) {
    const t = progress / 0.32
    r = c0[0] + (c1[0] - c0[0]) * t
    g = c0[1] + (c1[1] - c0[1]) * t
    b = c0[2] + (c1[2] - c0[2]) * t
  } else {
    const t = (progress - 0.32) / 0.68
    r = c1[0] + (c2[0] - c1[0]) * t
    g = c1[1] + (c2[1] - c1[1]) * t
    b = c1[2] + (c2[2] - c1[2]) * t
  }
  return `rgb(${r | 0},${g | 0},${b | 0})`
}

const MAX_SPARKS = 680

let disposeFireworks: (() => void) | undefined

function isFireworksActive(): boolean {
  const body = document.body
  if (!body) return false
  return !isGlassOff() && body.hasAttribute('data-ds-dark-theme') && body.dataset.bloomAmbienceDark === 'fireworks'
}

function readMotionAllowed(reducedMatches: boolean): boolean {
  const attr = document.body?.getAttribute('data-bloom-motion')
  if (attr === 'off' || attr === 'reduced' || reducedMatches) return false
  return readMotion()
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
  let winBlurred = false
  let active = false
  let motionAllowed = true
  let rafId = 0
  let lastTs = 0
  let nextLaunchAt = 0
  let width = 0
  let height = 0
  let dpr = 1
  const shells: Shell[] = []
  const sparks: Spark[] = []
  const flashes: Flash[] = []
  const matchQuery = (q: string) => (typeof window.matchMedia === 'function' ? window.matchMedia(q) : null)
  const reduced = matchQuery('(prefers-reduced-motion: reduce)')
  const forcedColors = matchQuery('(forced-colors: active)')
  const moreContrast = matchQuery('(prefers-contrast: more)')
  let reducedMatches = reduced?.matches ?? false
  let forcedColorsMatches = forcedColors?.matches ?? false
  let moreContrastMatches = moreContrast?.matches ?? false

  const canRun = () => !disposed && !document.hidden && !winBlurred && active && motionAllowed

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
    if (w === width && h === height && cv.width === Math.round(w * nextDpr)) return
    width = w
    height = h
    dpr = nextDpr
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
  }

  const spawnShell = (targetX?: number, targetY?: number) => {
    if (width <= 0 || height <= 0 || shells.length >= 4) return
    const sidebar = document.querySelector<HTMLElement>('[class*="_sidebarCol"]')
    const minX = sidebar ? Math.min(width * 0.35, sidebar.getBoundingClientRect().right + 48) : width * 0.08
    const span = Math.max(240, width - minX - 48)
    let tx = targetX
    if (tx === undefined) {
      const band = Math.random()
      // 落在主画布高空左/右两侧为主，留出正中安静阅读区
      if (band < 0.44) tx = minX + span * (0.06 + Math.random() * 0.28)
      else if (band < 0.88) tx = minX + span * (0.66 + Math.random() * 0.28)
      else tx = minX + span * (0.34 + Math.random() * 0.32)
    }
    const ty = targetY ?? height * (0.12 + Math.random() * 0.26)
    const startX = Math.max(minX, Math.min(width - 36, tx + (Math.random() - 0.5) * 90))
    const startY = height * (0.90 + Math.random() * 0.06)
    // 慢速升空，舒缓从容
    const flight = 48 + Math.random() * 18
    const pick = COLOR_SHIFTS[Math.floor(Math.random() * COLOR_SHIFTS.length)]
    const r = Math.random()
    const style: Shell['style'] = r < 0.42 ? 'peony' : r < 0.72 ? 'willow' : r < 0.88 ? 'double' : 'ring'
    // 小/中/大三档，大烟花缓缓舒展成大范围优雅光球
    const sr = Math.random()
    const scale = sr < 0.28 ? 0.72 : sr < 0.68 ? 1.12 : 1.56
    shells.push({
      x: startX,
      y: startY,
      vx: (tx - startX) / flight,
      vy: (ty - startY) / flight - 0.5 * 0.022 * flight,
      targetY: ty,
      color: pick[3],
      scale,
      style,
      trail: [],
    })
  }

  const burst = (shell: Shell) => {
    const pick = COLOR_SHIFTS[Math.floor(Math.random() * COLOR_SHIFTS.length)]
    const room = Math.max(0, MAX_SPARKS - sparks.length)
    if (room < 18) return
    const sc = shell.scale

    flashes.push({
      x: shell.x,
      y: shell.y,
      r: 10 * sc,
      maxR: (shell.style === 'willow' ? 150 : 128) * sc,
      life: 0,
      maxLife: 34,
      color: pick[3],
    })

    if (shell.style === 'ring' || shell.style === 'double') {
      const outerCount = Math.min(Math.round(42 * sc), Math.floor(room * 0.65))
      const innerCount = Math.min(Math.round(22 * sc), room - outerCount)
      for (let i = 0; i < outerCount; i++) {
        const a = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.05
        // 低初速 + 极小阻力 + 长寿命 = 慢镜头里缓缓舒展的大范围烟花
        const sp = (2.3 + Math.random() * (shell.style === 'double' ? 0.75 : 0.35)) * sc
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 118 + Math.random() * 38,
          size: (1.25 + Math.random() * 0.55) * Math.min(1.2, 0.8 + sc * 0.25),
          c0: pick[0], c1: pick[1], c2: pick[2],
          gravity: 0.014, drag: 0.981, twinkle: true, trail: [],
        })
      }
      for (let i = 0; i < innerCount; i++) {
        const a = (i / innerCount) * Math.PI * 2
        const sp = (1.25 + Math.random() * 0.3) * sc
        sparks.push({
          x: shell.x, y: shell.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 0, maxLife: 96 + Math.random() * 30,
          size: (1.05 + Math.random() * 0.45) * Math.min(1.15, 0.78 + sc * 0.22),
          c0: pick[0], c1: pick[2], c2: pick[1],
          gravity: 0.012, drag: 0.982, twinkle: false, trail: [],
        })
      }
      return
    }

    const isWillow = shell.style === 'willow'
    const count = Math.min(Math.round((isWillow ? 52 : 62) * sc), room)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = ((isWillow ? 1.15 : 1.35) + Math.random() * (isWillow ? 2.1 : 2.6)) * sc
      sparks.push({
        x: shell.x, y: shell.y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0,
        maxLife: (isWillow ? 148 : 116) + Math.random() * 44,
        size: (isWillow ? 1.15 + Math.random() * 0.5 : 1.25 + Math.random() * 0.65) * Math.min(1.2, 0.8 + sc * 0.24),
        c0: pick[0],
        c1: isWillow ? [255, 206, 92] : pick[1],
        c2: isWillow ? [255, 118, 62] : pick[2],
        gravity: isWillow ? 0.024 : 0.015,
        drag: isWillow ? 0.980 : 0.982,
        twinkle: !isWillow && i % 3 === 0,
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
    if (!canRun()) {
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
      // 从容舒缓：以单发为主、偶发双发错落，不抢视觉
      spawnShell()
      if (Math.random() < 0.28) spawnShell()
      nextLaunchAt = ts + 1250 + Math.random() * 950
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
      s.vy += 0.022 * dt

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

      const progress = p.life / p.maxLife
      const ratio = 1 - progress
      const flicker = p.twinkle && ratio < 0.55 ? 0.45 + 0.55 * Math.sin(p.life * 1.25) : 1
      // 刚炸开时火星全挤在圆心，叠加后会糊成一个白圆盘；散开前先压暗
      const spread = Math.min(1, p.life / 16) ** 2
      const alpha = Math.max(0, Math.pow(ratio, 1.35) * 0.90 * flicker * spread)
      const col = sampleShift(p.c0, p.c1, p.c2, progress)

      // 丝滑渐隐弧形拖尾
      for (let j = 1; j < p.trail.length; j++) {
        const frac = j / p.trail.length
        ctx.strokeStyle = col
        ctx.globalAlpha = alpha * frac * 0.58
        ctx.lineWidth = Math.max(0.55, p.size * frac * 0.85)
        ctx.beginPath()
        ctx.moveTo(p.trail[j - 1][0], p.trail[j - 1][1])
        ctx.lineTo(p.trail[j][0], p.trail[j][1])
        ctx.stroke()
      }

      // 柔和外晕 + 明亮星核
      ctx.fillStyle = col
      ctx.globalAlpha = alpha * 0.28
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 2.5 * (0.5 + 0.5 * ratio), 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = progress < 0.16 ? '#fffaf0' : col
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * (0.45 + 0.55 * ratio), 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
    rafId = requestAnimationFrame(frame)
  }

  const sync = () => {
    active = !forcedColorsMatches && !moreContrastMatches && isFireworksActive()
    motionAllowed = readMotionAllowed(reducedMatches)
    if (!canRun()) {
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
    stop()
    releaseCanvas()
  }

  const onFocus = () => {
    winBlurred = false
    sync()
  }

  const onResize = () => {
    if (!canRun()) return
    const cv = document.querySelector<HTMLCanvasElement>(`#${FIREWORKS_ID} canvas`)
    if (cv) resizeCanvas(cv)
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !canRun()) return
    const target = e.target as HTMLElement | null
    if (target?.closest('button, a, input, textarea, select, [contenteditable], .dsh-bloom-menu, .dsh-bloom-detail, [role="dialog"]')) return
    spawnShell(e.clientX, Math.min(e.clientY, height * 0.65))
  }

  const stopObserver = subscribeDomMutations((records) => {
    for (const r of records) {
      if (r.type === 'attributes') {
        const a = r.attributeName
        if (a === 'data-ds-dark-theme' || a === 'data-bloom-ambience-dark' || a === 'data-bloom-motion' || a === 'data-bloom-glass') {
          sync()
          return
        }
      }
    }
  })

  reduced?.addEventListener?.('change', onReducedChange)
  forcedColors?.addEventListener?.('change', onForcedColorsChange)
  moreContrast?.addEventListener?.('change', onMoreContrastChange)
  window.addEventListener('blur', onBlur)
  window.addEventListener('focus', onFocus)
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('visibilitychange', sync)
  sync()

  const dispose = () => {
    disposed = true
    stop()
    stopObserver()
    reduced?.removeEventListener?.('change', onReducedChange)
    forcedColors?.removeEventListener?.('change', onForcedColorsChange)
    moreContrast?.removeEventListener?.('change', onMoreContrastChange)
    window.removeEventListener('blur', onBlur)
    window.removeEventListener('focus', onFocus)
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
