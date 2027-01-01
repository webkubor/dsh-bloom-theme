/**
 * Dark-scheme stars, painted on one canvas.
 *
 * Each star used to be its own element with two infinite CSS animations: 270 compositor
 * layers and 540 animations that kept the compositor busy even on an idle page (#158).
 * The motion below is the same keyframes evaluated in one place, at 30 fps: stars drift
 * a few pixels per second, so a higher rate only costs power.
 */

import { isLiveTurnActive } from './dom.js'

export type StarCluster = 's-tr' | 's-bl' | 's-amb' | 's-galaxy-edge'

export interface Star {
  cluster: StarCluster
  tint: boolean
  /** Diameter and glow radius in CSS pixels. */
  size: number
  glow: number
  /** Percentages of the layer, or pixels from its right/top edge for the corner cluster. */
  x: number
  y: number
  dx: number
  dy: number
  peak: number
  /** Drift and twinkle periods with their phase offsets, in seconds. */
  drift: number
  twinkle: number
  driftPhase: number
  twinklePhase: number
}

import { subscribeDomMutations } from './dom-observer.js'

const FRAME_MS = 1000 / 30
const PRESET_CLUSTERS: Record<string, readonly StarCluster[]> = {
  galaxy: ['s-tr', 's-bl', 's-amb', 's-galaxy-edge'],
  diagonal: ['s-tr', 's-bl'],
}

export function visibleStars(stars: readonly Star[], preset: string | undefined): Star[] {
  const clusters = PRESET_CLUSTERS[preset ?? ''] ?? ['s-tr']
  return stars.filter((star) => clusters.includes(star.cluster))
}

/** CSS cubic-bezier() easing, sampled once so a frame only does lookups. */
function easing(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const at = (a: number, b: number, u: number) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3
  const table = Array.from({ length: 65 }, (_, i) => {
    let lo = 0, hi = 1
    for (let n = 0; n < 20; n++) {
      const mid = (lo + hi) / 2
      if (at(x1, x2, mid) < i / 64) lo = mid
      else hi = mid
    }
    return at(y1, y2, lo)
  })
  return (t) => {
    const i = Math.min(63, Math.floor(t * 64))
    return table[i] + (table[i + 1] - table[i]) * (t * 64 - i)
  }
}

const easeDrift = easing(.25, .6, .35, 1)
const easeInOut = easing(.42, 0, .58, 1)
const TWINKLE = [[0, 0], [.2, 1], [.35, .3], [.55, 1], [.75, .15], [1, 0]]
const FIREFLY = [[0, .24], [.22, 1], [.42, .4], [.66, .9], [.84, .3], [1, .24]]

/** Where a star is and how bright it is at `time` seconds. */
export function starFrame(star: Star, time: number, galaxy: boolean): { dx: number; dy: number; scale: number; opacity: number } {
  const p = ((time + star.driftPhase) / star.drift) % 1
  const first = p < .25
  const k = easeDrift(first ? p / .25 : (p - .25) / .75)
  const travel = first ? .35 * k : .35 + .65 * k
  const scale = first ? .3 + .6 * k : .9 + .1 * k

  const frames = galaxy && (star.cluster === 's-amb' || star.cluster === 's-galaxy-edge') ? FIREFLY : TWINKLE
  const q = ((time + star.twinklePhase) / star.twinkle) % 1
  let i = 1
  while (q > frames[i][0]) i++
  const [from, a] = frames[i - 1], [to, b] = frames[i]
  const opacity = star.peak * (a + (b - a) * easeInOut((q - from) / (to - from)))
  return { dx: star.dx * travel, dy: star.dy * travel, scale, opacity }
}

interface Palette { accent: string; second: string; third: string }

/** Fill, glow colour and glow radius of a star. */
export function starPaint(star: Star, galaxy: boolean, palette: Palette): { fill: string; glow: string; radius: number } {
  const cosmic = galaxy && (star.cluster === 's-amb' || (star.cluster === 's-bl' && star.tint))
  if (cosmic) {
    const color = star.tint ? palette.second : palette.third
    return { fill: `color-mix(in oklch, ${color} ${star.tint ? 55 : 45}%, #fff)`, glow: color, radius: star.glow * 1.6 }
  }
  if (star.tint) {
    return { fill: `color-mix(in oklch, ${palette.accent} 40%, #fff)`, glow: `color-mix(in oklch, ${palette.accent}, transparent 15%)`, radius: star.glow }
  }
  return { fill: '#fff', glow: 'rgba(255, 255, 255, 0.7)', radius: star.glow }
}

const disposers = new WeakMap<HTMLElement, () => void>()

/** Stop painting into `layer` and release its canvas. */
export function disposeStarfield(layer: HTMLElement): void {
  disposers.get(layer)?.()
}

/** Paint `stars` into `layer` while it is on screen. */
export function mountStarfield(layer: HTMLElement, stars: readonly Star[]): void {
  const doc = layer.ownerDocument
  const view = doc.defaultView
  const canvas = doc.createElement('canvas')
  canvas.className = 'dsh-bloom-starfield'
  layer.append(canvas)
  const ctx = canvas.getContext('2d')
  if (!view || !ctx || !doc.body) return

  // Every star is pre-rendered with its glow; a frame is then only drawImage calls.
  const atlas = doc.createElement('canvas')
  const reduced = view.matchMedia('(prefers-reduced-motion: reduce)')
  let shown: Star[] = []
  let cells: Array<{ x: number; y: number; size: number }> = []
  let atlasKey = ''
  let galaxy = false
  let width = 0, height = 0, dpr = 1
  let raf = 0, timer = 0, last = 0

  const buildAtlas = () => {
    const style = view.getComputedStyle(doc.body)
    const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
    const accent = read('--bloom-accent', '#6b8f71')
    const palette = { accent, second: read('--bloom-motion-2', accent), third: read('--bloom-motion-3', accent) }
    const preset = doc.body.dataset.bloomAmbienceDark
    const key = JSON.stringify([preset, dpr, palette])
    if (key === atlasKey) return
    atlasKey = key
    galaxy = preset === 'galaxy'
    shown = visibleStars(stars, preset)

    const paints = shown.map((star) => starPaint(star, galaxy, palette))
    let x = 0, y = 0, row = 0
    cells = shown.map((star, i) => {
      const size = Math.ceil((star.size + paints[i].radius * 2) * dpr) + 2
      if (x + size > 1024) { x = 0; y += row; row = 0 }
      const cell = { x, y, size }
      x += size
      row = Math.max(row, size)
      return cell
    })
    atlas.width = 1024
    atlas.height = y + row
    const paint = atlas.getContext('2d')
    if (!paint) return
    shown.forEach((star, i) => {
      const { x: left, y: top, size } = cells[i]
      paint.fillStyle = paints[i].fill
      paint.shadowColor = paints[i].glow
      paint.shadowBlur = paints[i].radius * dpr
      paint.beginPath()
      paint.arc(left + size / 2, top + size / 2, star.size / 2 * dpr, 0, Math.PI * 2)
      paint.fill()
    })
  }

  const paint = (time: number | null) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    shown.forEach((star, i) => {
      const frame = time === null ? { dx: 0, dy: 0, scale: 1, opacity: .4 } : starFrame(star, time, galaxy)
      if (frame.opacity < .01) return
      const left = star.cluster === 's-tr' ? width - star.x - star.size : star.x / 100 * width
      const top = star.cluster === 's-tr' ? star.y : star.y / 100 * height
      const { x, y, size } = cells[i]
      const drawn = size * frame.scale
      ctx.globalAlpha = Math.min(1, frame.opacity)
      ctx.drawImage(atlas, x, y, size, size,
        (left + star.size / 2 + frame.dx) * dpr - drawn / 2, (top + star.size / 2 + frame.dy) * dpr - drawn / 2, drawn, drawn)
    })
  }

  const pixelRatio = () => Math.min(view.devicePixelRatio || 1, 2)

  let winBlurred = false
  let liveTurn = false
  let liveTurnAt = 0

  const frameGap = (now: number) => {
    if (now - liveTurnAt >= 300) {
      liveTurnAt = now
      liveTurn = isLiveTurnActive(doc)
    }
    return liveTurn ? FRAME_MS * 2.5 : FRAME_MS
  }

  const tick = (now: number) => {
    if (doc.hidden || winBlurred) { stop(); return }
    // Moving to a display with another pixel ratio does not resize the layer.
    if (pixelRatio() !== dpr) { sync(); return }
    const gap = frameGap(now)
    // A small slack keeps 60 Hz displays on every second frame.
    if (now - last < gap - 3) { raf = view.requestAnimationFrame(tick); return }
    last = now
    paint(now / 1000)
    schedule(gap)
  }

  // Requesting a frame wakes the whole page even if nothing is painted in it, so sleep
  // through the frames in between instead of skipping them (#158).
  const schedule = (gap: number = FRAME_MS) => {
    timer = view.setTimeout(() => { raf = view.requestAnimationFrame(tick) }, Math.max(8, gap - 12))
  }
  const stop = () => {
    view.clearTimeout(timer)
    view.cancelAnimationFrame(raf)
    raf = 0
  }

  const sync = () => {
    stop()
    if (!layer.isConnected) { dispose(); return }
    // A hidden layer has no size: light scheme, other presets and the solid material.
    width = layer.clientWidth
    height = layer.clientHeight
    // The system preference wins: it shows still stars instead of none.
    const off = doc.body.dataset.bloomMotion === 'off' && !reduced.matches
    canvas.hidden = off
    if (!width || !height || off) return
    dpr = pixelRatio()
    const w = Math.round(width * dpr), h = Math.round(height * dpr)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    buildAtlas()
    if (reduced.matches) paint(null)
    else if (!doc.hidden && !winBlurred) {
      paint(view.performance.now() / 1000)
      raf = view.requestAnimationFrame(tick)
    }
  }

  const onBlur = () => {
    winBlurred = true
    stop()
  }
  const onFocus = () => {
    winBlurred = false
    if (!doc.hidden) sync()
  }
  const onVisibility = () => {
    if (doc.hidden) stop()
    else if (!winBlurred) sync()
  }

  const dispose = () => {
    stop()
    resize.disconnect()
    stopAttributes()
    reduced.removeEventListener('change', sync)
    view.removeEventListener('blur', onBlur)
    view.removeEventListener('focus', onFocus)
    doc.removeEventListener('visibilitychange', onVisibility)
    canvas.width = canvas.height = atlas.width = atlas.height = 0
    disposers.delete(layer)
  }
  disposers.set(layer, dispose)

  // Also fires when the layer is attached, hidden, shown or removed.
  const resize = new view.ResizeObserver(sync)
  resize.observe(layer)
  const stopAttributes = subscribeDomMutations((records) => {
    for (const r of records) {
      if (r.type === 'attributes' && r.target === doc.body) {
        const a = r.attributeName
        if (a === 'data-bloom-variant' || a === 'data-ds-dark-theme' || a === 'data-bloom-ambience-dark' || a === 'data-bloom-motion') {
          sync()
          return
        }
      }
    }
  })
  reduced.addEventListener('change', sync)
  view.addEventListener('blur', onBlur)
  view.addEventListener('focus', onFocus)
  doc.addEventListener('visibilitychange', onVisibility)
}
