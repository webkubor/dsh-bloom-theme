/**
 * 冬天的满屏飘雪：垫在文字后面，近处的大而快，远处的小而慢。
 * 落到输入框上积起来的那层在 season-scene.ts。
 * 切走、页面不可见或停用动效时立刻停帧并释放画布。
 */
import { subscribeDomMutations } from './dom-observer.js'
import { isMotionAllowed, readFrostEnabled } from './dom.js'
import { isGlassOff } from './glass.js'
import { resolveSeason } from './season.js'

export const SNOWFALL_ID = 'dsh-bloom-snowfall'
/** 正在过冬天：夜空的星星调淡，流星只偶尔一颗。 */
export const SNOWING_ATTR = 'data-bloom-snowing'

const WATCHED = new Set([
  'data-bloom-frost', 'data-bloom-season-choice', 'data-bloom-season-override',
  'data-bloom-motion', 'data-bloom-glass', 'data-ds-dark-theme',
])
const FRAME_MS = 1000 / 30
const AREA_PER_FLAKE = 11000
const MAX_FLAKES = 160
const SPRITE = 32

interface Flake { x: number; y: number; radius: number; speed: number; alpha: number; sway: number; phase: number }

let disposeSnowfall: (() => void) | undefined

function makeFlake(width: number, height: number): Flake {
  const near = Math.random() ** 2.2
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 1.3 + near * 3.6,
    speed: 16 + near * 38,
    alpha: 0.34 + Math.random() * 0.3,
    sway: 5 + near * 14,
    phase: Math.random() * Math.PI * 2,
  }
}

function flakeSprite(dark: boolean): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = SPRITE
  const ctx = sprite.getContext('2d')
  if (!ctx) return sprite
  const half = SPRITE / 2
  const glow = ctx.createRadialGradient(half, half, 0, half, half, half)
  // 浅色底上白雪看不见，换成边缘化开的淡蓝
  const stops: [number, string][] = dark
    ? [[0, 'rgb(236 244 255)'], [0.45, 'rgb(236 244 255 / .8)'], [1, 'rgb(236 244 255 / 0)']]
    : [[0, 'rgb(128 170 224)'], [0.3, 'rgb(128 170 224 / .8)'], [1, 'rgb(128 170 224 / 0)']]
  for (const [at, color] of stops) glow.addColorStop(at, color)
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SPRITE, SPRITE)
  return sprite
}

export function initSnowfall(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeSnowfall?.()
  const canvas = document.createElement('canvas')
  canvas.id = SNOWFALL_ID
  canvas.setAttribute('aria-hidden', 'true')
  let disposed = false
  let wanted = false
  let frame = 0
  let last = 0
  let flakes: Flake[] = []
  let sprite: HTMLCanvasElement | undefined
  let scale = 1

  const stop = () => {
    window.cancelAnimationFrame(frame)
    frame = 0
    flakes = []
    canvas.width = canvas.height = 0
    canvas.remove()
  }

  const resize = () => {
    if (!frame) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const count = Math.min(MAX_FLAKES, Math.round((canvas.width * canvas.height) / AREA_PER_FLAKE))
    flakes = Array.from({ length: count }, () => makeFlake(canvas.width, canvas.height))
  }

  const draw = (now: number) => {
    frame = window.requestAnimationFrame(draw)
    if (now - last < FRAME_MS - 2) return
    const seconds = Math.min(0.1, (now - last) / 1000)
    last = now
    const ctx = canvas.getContext('2d')
    if (!ctx || !sprite) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const flake of flakes) {
      flake.y += flake.speed * seconds
      flake.phase += seconds * 0.7
      if (flake.y > canvas.height + flake.radius) {
        flake.y = -flake.radius
        flake.x = Math.random() * canvas.width
      }
      const radius = flake.radius * scale
      ctx.globalAlpha = flake.alpha
      ctx.drawImage(sprite, flake.x + Math.sin(flake.phase) * flake.sway - radius, flake.y - radius, radius * 2, radius * 2)
    }
  }

  const sync = () => {
    if (disposed) return
    const winter = readFrostEnabled() && !isGlassOff() && resolveSeason() === 'winter'
    document.body.toggleAttribute(SNOWING_ATTR, winter)
    wanted = winter && !document.hidden && isMotionAllowed()
    // 装饰层比这里晚挂上；挂到 body 会被压在应用底下，等它出现再画
    const host = document.querySelector('.dsh-bloom-overlay')
    if (!wanted || !host) return stop()
    const dark = document.body.hasAttribute('data-ds-dark-theme')
    sprite = flakeSprite(dark)
    scale = dark ? 1 : 1.4
    if (canvas.parentElement !== host) host.append(canvas)
    if (frame) return
    last = performance.now()
    frame = window.requestAnimationFrame(draw)
    resize()
  }

  const stopDomObserver = subscribeDomMutations((records) => {
    const changed = records.some((r) => r.type === 'attributes' && r.target === document.body && WATCHED.has(r.attributeName ?? ''))
    if (changed || (wanted && !canvas.isConnected)) sync()
  })
  const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  motionQuery?.addEventListener('change', sync)
  window.addEventListener('resize', resize, { passive: true })
  document.addEventListener('visibilitychange', sync)
  sync()

  const dispose = () => {
    disposed = true
    stop()
    stopDomObserver()
    motionQuery?.removeEventListener('change', sync)
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', sync)
    document.body.removeAttribute(SNOWING_ATTR)
    if (disposeSnowfall === dispose) disposeSnowfall = undefined
  }
  disposeSnowfall = dispose
  return dispose
}
