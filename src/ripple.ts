/**
 * ASCII 等宽字符矩阵 + 2D 拉普拉斯波动方程色散水波场（参考 obsidian-prism ripple-core）。
 *
 * 特点：
 *   1. 预烘焙字符图集，保留上一帧像素，只改写变化的字形并提交脏矩形；
 *   2. 采样当前 Bloom 主题的 --dsw-alias-label-tertiary 与 --bloom-motion-1/2/3 / --bloom-accent；
 *   3. 开始窗口呈细腻分形云雾字符暗纹，对话区退至极静底纹，背景 preset=off 或禁用动效时不绘常驻底纹；
 *   4. 零常驻 rAF 循环：静置只绘制 1 帧即停，仅在 pointerdown 激发水波时步进，平息后自动停机。
 */

import { isLiveTurnActive, isMotionAllowed } from './dom.js'
import { subscribeDomMutations } from './dom-observer.js'
import { isGlassOff } from './glass.js'

export const RIPPLES_ID = 'dsh-bloom-ripples'
const RIPPLE_THROTTLE_MS = 60
const CELL_W = 8
const CELL_H = 15
const FONT_SIZE = 10
const GLYPHS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DIGITS_LEN = 10
const LETTERS_LEN = 52
const WAVE_STEP = 1 / 600
const MAX_ADVANCE = 0.05
const REST_HEIGHT = 0.003
const SPEED_NEAR = 960
const SPEED_FAR = 78
const SPEED_FALLOFF = 220
const WAVE_DAMPING = 1.05
const WAVE_GAIN = 3.4
const GLOW_DECAY = 0.85
const CLOUD_SCALE = 100
const PATCH_SCALE = 60
const TURBULENCE = 0.45
const TURBULENCE_SCALE = 180
const TAU = Math.PI * 2
const LITTLE_ENDIAN = new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44

const FOREGROUND_SELECTOR = [
  'button', 'a', 'input', 'textarea', 'select', 'label', 'summary', 'details', 'dialog',
  'img', 'video', 'audio', 'canvas', 'svg', 'pre', 'code', 'table',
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

function hash2(a: number, b: number): number {
  let h = (a * 374761393 + b * 668265263) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function valueNoise(x: number, y: number): number {
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const fx = x - x0
  const fy = y - y0
  const sx = fx * fx * (3 - 2 * fx)
  const sy = fy * fy * (3 - 2 * fy)
  const top = hash2(x0, y0) + (hash2(x0 + 1, y0) - hash2(x0, y0)) * sx
  const bot = hash2(x0, y0 + 1) + (hash2(x0 + 1, y0 + 1) - hash2(x0, y0 + 1)) * sx
  return top + (bot - top) * sy
}

function fractalNoise(x: number, y: number): number {
  return (valueNoise(x, y) * 4 + valueNoise(x * 2.1 + 7, y * 2.1 + 3) * 2 + valueNoise(x * 4.3 + 13, y * 4.3 + 11)) / 7
}

function smooth01(v: number): number {
  const c = v < 0 ? 0 : v > 1 ? 1 : v
  return c * c * (3 - 2 * c)
}

function glyphIndexAt(col: number, row: number): number {
  const isDigit = hash2(col * 7 + 13, row * 11 + 3) < 0.3
  const pick = hash2(col * 131 + 5, row * 197 + 17)
  return isDigit ? Math.floor(pick * DIGITS_LEN) : DIGITS_LEN + Math.floor(pick * LETTERS_LEN)
}

interface WaveSource {
  col: number
  row: number
  time: number
  delay: number
  duration: number
  radius: number
  amplitude: number
  frequency: number
}

interface WaveField {
  readonly height: Float32Array
  active(): boolean
  disturb(col: number, row: number, opts?: { delay?: number; duration?: number; radius?: number; amplitude?: number; frequency?: number }): void
  advance(dtSec: number): void
  clear(): void
}

function createWaveField(cols: number, rows: number): WaveField {
  const cells = cols * rows
  const height = new Float32Array(cells)
  const velocity = new Float32Array(cells)
  const speedSq = new Float32Array(cells)
  const speedFactor = new Float32Array(cells)
  const damping = new Float32Array(cells)
  const sources: WaveSource[] = []

  const invW2 = 1 / (CELL_W * CELL_W)
  const invH2 = 1 / (CELL_H * CELL_H)
  const decayMul = 1 - 0.35 * WAVE_STEP
  let moving = false
  let behind = 0
  let basePrimed = false
  let actC0 = cols
  let actC1 = -1
  let actR0 = rows
  let actR1 = -1

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c
      const n = fractalNoise((c * CELL_W) / TURBULENCE_SCALE + 19, (r * CELL_H) / TURBULENCE_SCALE + 43)
      speedFactor[idx] = Math.min(1.4, Math.max(0.35, 1 + TURBULENCE * (n - 0.5) * 3.0))
      const edge = Math.min(c, r, cols - 1 - c, rows - 1 - r)
      const border = Math.max(0, 1 - edge / 6)
      damping[idx] = WAVE_DAMPING + border * border * 12
    }
  }

  const primeFar = () => {
    if (basePrimed) return
    for (let i = 0; i < cells; i++) {
      const s = SPEED_FAR * speedFactor[i]
      speedSq[i] = s * s
    }
    basePrimed = true
  }

  const boostSpeeds = (col: number, row: number) => {
    primeFar()
    const reachPx = SPEED_FALLOFF * 4.2
    const maxSq = reachPx * reachPx
    const rC = Math.ceil(reachPx / CELL_W)
    const rR = Math.ceil(reachPx / CELL_H)
    const r0 = Math.max(0, row - rR)
    const r1 = Math.min(rows - 1, row + rR)
    const c0 = Math.max(0, col - rC)
    const c1 = Math.min(cols - 1, col + rC)
    const boost = SPEED_NEAR - SPEED_FAR
    for (let r = r0; r <= r1; r++) {
      const dy = (r - row) * CELL_H
      const dy2 = dy * dy
      const rowOff = r * cols
      for (let c = c0; c <= c1; c++) {
        const dx = (c - col) * CELL_W
        const d2 = dx * dx + dy2
        if (d2 > maxSq) continue
        const idx = rowOff + c
        const sp = (SPEED_FAR + boost * Math.exp(-Math.sqrt(d2) / SPEED_FALLOFF)) * speedFactor[idx]
        const sq = sp * sp
        if (sq > speedSq[idx]) speedSq[idx] = sq
      }
    }
  }

  const drive = () => {
    let keep = 0
    for (let s = 0; s < sources.length; s++) {
      const src = sources[s]
      if (src.delay > 0) {
        src.delay -= WAVE_STEP
        sources[keep++] = src
        continue
      }
      const env = Math.sin((Math.PI * src.time) / src.duration)
      const rate = Math.cos(TAU * src.frequency * src.time) * TAU * src.frequency
      const inv2r2 = 1 / (2 * src.radius * src.radius)
      const gain = 1.35 * src.amplitude * env * rate * WAVE_STEP
      const rC = Math.ceil((src.radius * 3) / CELL_W)
      const rR = Math.ceil((src.radius * 3) / CELL_H)
      const r0 = Math.max(0, src.row - rR)
      const r1 = Math.min(rows - 1, src.row + rR)
      const c0 = Math.max(0, src.col - rC)
      const c1 = Math.min(cols - 1, src.col + rC)
      if (r0 < actR0) actR0 = r0
      if (r1 > actR1) actR1 = r1
      if (c0 < actC0) actC0 = c0
      if (c1 > actC1) actC1 = c1
      for (let r = r0; r <= r1; r++) {
        const dy = (r - src.row) * CELL_H
        const ey = Math.exp(-(dy * dy) * inv2r2)
        const rowOff = r * cols
        for (let c = c0; c <= c1; c++) {
          const dx = (c - src.col) * CELL_W
          const ex = Math.exp(-(dx * dx) * inv2r2)
          let v = height[rowOff + c] + gain * ey * ex
          const av = Math.abs(v)
          if (av > 0.9) v = (v < 0 ? -1 : 1) * (0.9 + 0.7 * Math.tanh((av - 0.9) / 0.7))
          height[rowOff + c] = v
        }
      }
      src.time += WAVE_STEP
      if (src.time < src.duration) sources[keep++] = src
    }
    sources.length = keep
  }

  const step = () => {
    let peak = 0
    if (actC0 <= actC1 && actR0 <= actR1) {
      const rStart = Math.max(0, actR0 - 1)
      const rEnd = Math.min(rows - 1, actR1 + 1)
      const cStart = Math.max(0, actC0 - 1)
      const cEnd = Math.min(cols - 1, actC1 + 1)
      for (let r = rStart; r <= rEnd; r++) {
        const rowOff = r * cols
        // Reuse horizontal neighbours and resolve vertical boundaries once per row.
        const aboveRow = r > 0 ? rowOff - cols : rowOff
        const belowRow = r + 1 < rows ? rowOff + cols : rowOff
        let here = height[rowOff + cStart]
        let left = cStart > 0 ? height[rowOff + cStart - 1] : here
        for (let c = cStart; c <= cEnd; c++) {
          const idx = rowOff + c
          const right = c + 1 < cols ? height[idx + 1] : here
          const above = height[aboveRow + c]
          const below = height[belowRow + c]
          const lap = (left + right - 2 * here) * invW2 + (above + below - 2 * here) * invH2
          velocity[idx] += (speedSq[idx] * lap - damping[idx] * velocity[idx]) * WAVE_STEP
          left = here
          here = right
        }
      }
      let nC0 = cols, nC1 = -1, nR0 = rows, nR1 = -1
      for (let r = rStart; r <= rEnd; r++) {
        const rowOff = r * cols
        for (let c = cStart; c <= cEnd; c++) {
          const idx = rowOff + c
          const vel = velocity[idx]
          const h = (height[idx] + vel * WAVE_STEP) * decayMul
          const a = Math.abs(h)
          const av = Math.abs(vel)
          if (a > peak) peak = a
          if (a > 1e-5 || av > 5e-5) {
            height[idx] = h
            if (c < nC0) nC0 = c
            if (c > nC1) nC1 = c
            if (r < nR0) nR0 = r
            if (r > nR1) nR1 = r
          } else if (h !== 0 || vel !== 0) {
            height[idx] = 0
            velocity[idx] = 0
          }
        }
      }
      actC0 = nC0; actC1 = nC1; actR0 = nR0; actR1 = nR1
    }
    drive()
    moving = sources.length > 0 || peak > REST_HEIGHT
    if (!moving) {
      height.fill(0)
      velocity.fill(0)
      speedSq.fill(0)
      basePrimed = false
      actC0 = cols; actC1 = -1; actR0 = rows; actR1 = -1
    }
  }

  return {
    height,
    active: () => moving,
    disturb(col, row, opts = {}) {
      if (cols <= 0 || rows <= 0) return
      const c = Math.max(0, Math.min(cols - 1, Math.floor(col)))
      const r = Math.max(0, Math.min(rows - 1, Math.floor(row)))
      boostSpeeds(c, r)
      sources.push({
        col: c,
        row: r,
        time: 0,
        delay: opts.delay ?? 0,
        duration: opts.duration ?? 0.42,
        radius: opts.radius ?? 34,
        amplitude: opts.amplitude ?? 1.25,
        frequency: opts.frequency ?? 6.0,
      })
      moving = true
    },
    advance(dtSec) {
      if (!moving) return
      behind = Math.min(MAX_ADVANCE, behind + Math.max(0, dtSec))
      while (behind >= WAVE_STEP && moving) {
        step()
        behind -= WAVE_STEP
      }
    },
    clear() {
      sources.length = 0
      height.fill(0)
      velocity.fill(0)
      speedSq.fill(0)
      moving = false
      behind = 0
      basePrimed = false
      actC0 = cols; actC1 = -1; actR0 = rows; actR1 = -1
    },
  }
}

type RGB = [number, number, number]

function parseCssColor(color: string, fallback: RGB): RGB {
  if (!color || typeof document === 'undefined') return fallback
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 1
    const ctx = c.getContext('2d')
    if (!ctx) return fallback
    ctx.clearRect(0, 0, 1, 1)
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    const d = ctx.getImageData(0, 0, 1, 1).data
    if (d[3] === 0) return fallback
    return [d[0], d[1], d[2]]
  } catch {
    return fallback
  }
}

interface Atlas {
  gw: number
  gh: number
  scale: number
  mask: Uint8Array
}

function buildGlyphAtlas(scale: number): Atlas | null {
  const gw = Math.max(1, Math.round(CELL_W * scale))
  const gh = Math.max(1, Math.round(CELL_H * scale))
  const c = document.createElement('canvas')
  c.width = gw * GLYPHS.length
  c.height = gh
  const ctx = c.getContext('2d')
  if (!ctx) return null
  ctx.scale(scale, scale)
  ctx.font = `500 ${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff'
  for (let i = 0; i < GLYPHS.length; i++) {
    ctx.fillText(GLYPHS[i], i * CELL_W + CELL_W * 0.5, CELL_H * 0.54)
  }
  const img = ctx.getImageData(0, 0, c.width, gh).data
  const area = gw * gh
  const mask = new Uint8Array(area * GLYPHS.length)
  for (let i = 0; i < GLYPHS.length; i++) {
    const base = i * area
    const ox = i * gw
    for (let y = 0; y < gh; y++) {
      const rowStart = (y * c.width + ox) * 4
      for (let x = 0; x < gw; x++) {
        mask[base + y * gw + x] = img[rowStart + x * 4 + 3]
      }
    }
  }
  return { gw, gh, scale, mask }
}

export function buildRipplesLayer(doc: Document): HTMLElement {
  const el = doc.createElement('div')
  el.id = RIPPLES_ID
  el.className = RIPPLES_ID
  el.setAttribute('aria-hidden', 'true')
  const cv = doc.createElement('canvas')
  cv.className = 'dsh-bloom-ripple-canvas'
  el.appendChild(cv)
  return el
}

// A paragraph fills its row. The caret snaps to the nearest text even in the blank
// part, so check the adjacent characters on their individual visual lines.
const PROSE_SELECTOR = 'p, li, blockquote, h1, h2, h3, h4, h5, h6'

export function isAmbientBackgroundTarget(target: EventTarget | null, x?: number, y?: number): boolean {
  if (!(target instanceof Element) || !document.body?.contains(target)) return false
  if (target.closest(FOREGROUND_SELECTOR)) return false
  if (!target.closest(PROSE_SELECTOR)) return true
  if (x === undefined || y === undefined) return false

  const caret = document.caretPositionFromPoint?.(x, y)
  const range = caret ? document.createRange() : document.caretRangeFromPoint?.(x, y)
  if (!range) return false
  const node = caret?.offsetNode ?? range.startContainer
  if (!(node instanceof Text)) return true
  const offset = caret?.offset ?? range.startOffset
  range.setStart(node, Math.max(0, offset - 1))
  range.setEnd(node, Math.min(node.length, offset + 1))
  for (const rect of range.getClientRects()) {
    if (x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom) return false
  }
  return true
}

function isMatrixAmbienceActive(): boolean {
  const body = document.body
  if (!body) return false
  return !isGlassOff() && body.hasAttribute('data-ds-dark-theme') && body.dataset.bloomAmbienceDark === 'matrix'
}

export function initAmbientRipple(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeCurrent?.()

  let ownsLayer = false
  let rafId = 0
  let lastFrameAt = 0
  let lastClickAt = 0
  let lastCanvas: HTMLCanvasElement | null = null
  let cols = 0
  let rows = 0
  let widthCss = 0
  let heightCss = 0
  let wave: WaveField | null = null
  let glow = new Float32Array(0)
  let baseMask = new Float32Array(0)
  let glyphs = new Uint8Array(0)
  let image: ImageData | null = null
  let pixels: Uint32Array | null = null
  let atlas: Atlas | null = null
  let colors = new Uint32Array(0)
  let offsets = new Uint32Array(0)
  let coverage = new Uint8Array(0)
  let starts = new Uint32Array(0)
  let refreshBase = true

  const getOrCreateLayer = (): { layer: HTMLElement; canvas: HTMLCanvasElement } | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${RIPPLES_ID}`))
    let layer = matches.find((el) => el.closest('.dsh-bloom-overlay') !== null) ?? matches[0] ?? null
    if (layer) {
      for (const el of matches) {
        if (el !== layer) el.remove()
      }
      if (layer.closest('.dsh-bloom-overlay') !== null) ownsLayer = false
    } else {
      const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
      if (!host) return null
      layer = buildRipplesLayer(document)
      host.appendChild(layer)
      ownsLayer = true
    }
    let canvas = layer.querySelector<HTMLCanvasElement>('canvas.dsh-bloom-ripple-canvas')
    if (!canvas) {
      canvas = document.createElement('canvas')
      canvas.className = 'dsh-bloom-ripple-canvas'
      layer.appendChild(canvas)
    }
    return { layer, canvas }
  }

  const sampleTheme = () => {
    const body = document.body
    const dark = body?.hasAttribute('data-ds-dark-theme') ?? true
    const cs = body ? window.getComputedStyle(body) : null
    const rawInk = cs?.getPropertyValue('--dsw-alias-label-tertiary').trim() || ''
    const rawAcc = cs?.getPropertyValue('--bloom-accent').trim() || ''
    const rawM1 = cs?.getPropertyValue('--bloom-motion-1').trim() || rawAcc
    const rawM2 = cs?.getPropertyValue('--bloom-motion-2').trim() || rawAcc
    const rawM3 = cs?.getPropertyValue('--bloom-motion-3').trim() || rawAcc

    const ink = parseCssColor(rawInk, dark ? [168, 174, 188] : [96, 108, 128])
    const acc = parseCssColor(rawAcc, dark ? [130, 178, 162] : [64, 118, 98])
    const m1 = parseCssColor(rawM1, acc)
    const m2 = parseCssColor(rawM2, acc)
    const m3 = parseCssColor(rawM3, acc)
    const spectrum: RGB[] = [m1, acc, m2, m3]

    const isHero =
      document.querySelector('[data-content-phase="hero"]') !== null ||
      document.querySelector('div[class*="_bubble"]') === null

    const matrixOn = isMatrixAmbienceActive()
    const motionOk = isMotionAllowed()
    const idleAlpha = !motionOk || !matrixOn ? 0 : isHero ? 0.11 : 0.032

    return { dark, ink, spectrum, idleAlpha }
  }

  let cachedTheme: ReturnType<typeof sampleTheme>
  const refreshTheme = () => {
    cachedTheme = sampleTheme()
    refreshBase = true
  }

  const syncGrid = (canvas: HTMLCanvasElement) => {
    const w = Math.max(0, window.innerWidth)
    const h = Math.max(0, window.innerHeight)
    const scale = Math.min(window.devicePixelRatio || 1, 1.5)
    const atlasChanged = !atlas || Math.abs(atlas.scale - scale) > 0.05
    if (atlasChanged) {
      atlas = buildGlyphAtlas(scale)
    }
    const nextCols = Math.max(1, Math.floor(w / CELL_W))
    const nextRows = Math.max(1, Math.floor(h / CELL_H))
    const bufW = atlas ? nextCols * atlas.gw : Math.max(1, Math.round(w * scale))
    const bufH = atlas ? nextRows * atlas.gh : Math.max(1, Math.round(h * scale))

    if (atlasChanged || canvas !== lastCanvas || nextCols !== cols || nextRows !== rows || canvas.width !== bufW || canvas.height !== bufH) {
      lastCanvas = canvas
      widthCss = w
      heightCss = h
      cols = nextCols
      rows = nextRows
      canvas.width = bufW
      canvas.height = bufH
      const cells = cols * rows
      wave = createWaveField(cols, rows)
      glow = new Float32Array(cells)
      baseMask = new Float32Array(cells)
      glyphs = new Uint8Array(cells)
      colors = new Uint32Array(cells)
      refreshBase = true
      // A cell never changes glyph. Store just the inked pixels, with offsets
      // relative to the cell origin in the full image (rebuild if stride changes).
      if (atlas) {
        const { gw, gh, mask } = atlas
        offsets = new Uint32Array(mask.length)
        coverage = new Uint8Array(mask.length)
        starts = new Uint32Array(GLYPHS.length + 1)
        let n = 0
        for (let g = 0; g < GLYPHS.length; g++) {
          starts[g] = n
          for (let y = 0; y < gh; y++) {
            for (let x = 0; x < gw; x++) {
              const a = mask[(g * gh + y) * gw + x]
              if (!a) continue
              offsets[n] = y * bufW + x
              coverage[n++] = a
            }
          }
        }
        starts[GLYPHS.length] = n
      }
      const fCols = Math.max(1, cols * 0.05)
      const fRows = Math.max(1, rows * 0.05)
      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H + CELL_H * 0.5
        const ey = smooth01((Math.min(r, rows - 1 - r) + 0.5) / fRows)
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c
          const x = c * CELL_W + CELL_W * 0.5
          const ex = smooth01((Math.min(c, cols - 1 - c) + 0.5) / fCols)
          const cloud = 0.28 + 0.72 * smooth01((fractalNoise(x / CLOUD_SCALE, y / CLOUD_SCALE) - 0.38) / 0.24)
          const patch = 0.35 + 0.65 * smooth01((fractalNoise(x / PATCH_SCALE + 31, y / PATCH_SCALE + 17) - 0.35) / 0.3)
          baseMask[idx] = ex * ey * cloud * patch
          glyphs[idx] = glyphIndexAt(c, r)
        }
      }
      const ctx = canvas.getContext('2d')
      if (ctx) {
        image = ctx.createImageData(bufW, bufH)
        pixels = new Uint32Array(image.data.buffer)
      }
    }
  }

  const paintFrame = (dtSec: number): boolean => {
    const canvas = lastCanvas?.isConnected ? lastCanvas : getOrCreateLayer()?.canvas
    if (!canvas) return false
    syncGrid(canvas)
    const ctx = canvas.getContext('2d')
    if (!ctx || !atlas || !image || !pixels || !wave) return false
    const { dark, ink, spectrum, idleAlpha } = cachedTheme
    const decay = dtSec > 0 ? Math.exp(-dtSec / GLOW_DECAY) : 1
    const hArr = wave.height
    const { gw, gh } = atlas
    const bufW = image.width
    const inv2W = 1 / (2 * CELL_W)
    const inv2H = 1 / (2 * CELL_H)
    let anyGlow = false

    let x0 = cols, x1 = -1, y0 = rows, y1 = -1
    for (let r = 0; r < rows; r++) {
      const rowOff = r * cols
      const pixelRow = r * gh * bufW
      for (let c = 0; c < cols; c++) {
        const idx = rowOff + c
        const here = hArr[idx]
        const prevG = glow[idx]
        if (!refreshBase && here === 0 && prevG === 0) continue
        let lit = 0
        let strength = 0

        if (here !== 0 || prevG !== 0) {
          strength = Math.tanh(WAVE_GAIN * Math.abs(here))
          const decayed = prevG * decay
          lit = decayed > strength ? decayed : strength
          if (lit < 0.01) lit = 0
          glow[idx] = lit
          if (lit > 0) anyGlow = true
        }

        const baseA = idleAlpha * baseMask[idx]
        let alpha = baseA
        let cr = ink[0]
        let cg = ink[1]
        let cb = ink[2]

        if (lit > 0) {
          const waveBoost = Math.min(0.68, (lit * 0.28 + strength * 0.72) * (dark ? 0.92 : 0.76))
          alpha = Math.min(0.85, baseA + waveBoost)
          const left = c > 0 ? hArr[idx - 1] : here
          const right = c < cols - 1 ? hArr[idx + 1] : here
          const above = r > 0 ? hArr[idx - cols] : here
          const below = r < rows - 1 ? hArr[idx + cols] : here
          const gx = (right - left) * inv2W
          const gy = (below - above) * inv2H
          let hue = Math.atan2(gy, gx + 1e-6) / TAU + Math.tanh(here * 2.2) * 0.25
          hue -= Math.floor(hue)
          const sf = hue * 4
          const si = Math.min(3, Math.floor(sf))
          const st = sf - si
          const sa = spectrum[si]
          const sb = spectrum[(si + 1) & 3]
          const tr = sa[0] + (sb[0] - sa[0]) * st
          const tg = sa[1] + (sb[1] - sa[1]) * st
          const tb = sa[2] + (sb[2] - sa[2]) * st
          const mix = Math.min(1, 0.45 + strength * 0.55)
          cr += (tr - cr) * mix
          cg += (tg - cg) * mix
          cb += (tb - cb) * mix
          if (dark && strength > 0.35) {
            const lift = (strength - 0.35) * 0.35
            cr += (255 - cr) * lift
            cg += (255 - cg) * lift
            cb += (255 - cb) * lift
          }
        }

        // Compare at the same 8-bit precision used by ImageData, not wave height:
        // a changing gradient can change hue even if opacity stays constant.
        const a8 = alpha < 0.008 ? 0 : Math.round(alpha * 255) & 255
        const R = Math.round(cr) & 255
        const G = Math.round(cg) & 255
        const B = Math.round(cb) & 255
        const rgb = LITTLE_ENDIAN ? (B << 16) | (G << 8) | R : (R << 24) | (G << 16) | (B << 8)
        const color = a8 === 0 ? 0 : (LITTLE_ENDIAN ? (a8 << 24) | rgb : rgb | a8) >>> 0
        if (colors[idx] === color) continue
        colors[idx] = color
        const g = glyphs[idx]
        const out = pixelRow + c * gw
        for (let m = starts[g]; m < starts[g + 1]; m++) {
          const av = (coverage[m] * a8) >> 8
          // Explicitly erase faded pixels; the buffer is no longer cleared per frame.
          pixels[out + offsets[m]] = !av ? 0 : LITTLE_ENDIAN ? (av << 24) | rgb : rgb | av
        }
        if (c < x0) x0 = c
        if (c > x1) x1 = c
        if (r < y0) y0 = r
        if (r > y1) y1 = r
      }
    }
    refreshBase = false
    if (x1 >= x0) {
      ctx.putImageData(image, 0, 0, x0 * gw, y0 * gh, (x1 - x0 + 1) * gw, (y1 - y0 + 1) * gh)
    }
    const active = wave.active() || anyGlow
    if (!active) canvas.removeAttribute('data-active')
    else if (!canvas.hasAttribute('data-active')) canvas.dataset.active = 'true'
    return active
  }

  let winBlurred = false
  let liveTurn = false
  let liveTurnAt = 0

  const tick = (now: number) => {
    rafId = 0
    if (document.hidden || winBlurred || !wave) return
    if (now - liveTurnAt >= 250) {
      liveTurnAt = now
      liveTurn = isLiveTurnActive()
    }
    if (liveTurn && lastFrameAt > 0 && now - lastFrameAt < 64) {
      rafId = window.requestAnimationFrame(tick)
      return
    }
    const dt = lastFrameAt > 0 ? Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000)) : 0.016
    lastFrameAt = now
    wave.advance(dt)
    const keepGoing = paintFrame(dt)
    if (keepGoing && isMotionAllowed()) {
      rafId = window.requestAnimationFrame(tick)
    } else {
      lastFrameAt = 0
    }
  }

  const scheduleSingleDraw = () => {
    if (!isMatrixAmbienceActive()) {
      // Keep the overlay slot, not a full-screen backing store, for other presets.
      if (!lastCanvas) { getOrCreateLayer(); return }
      lastCanvas.removeAttribute('data-active')
      lastCanvas.width = lastCanvas.height = 0
      lastCanvas = null
      wave = image = pixels = null
      glow = baseMask = new Float32Array(0)
      glyphs = new Uint8Array(0)
      colors = new Uint32Array(0)
      return
    }
    refreshTheme()
    if (!rafId && !document.hidden && !winBlurred) {
      paintFrame(0)
    }
  }

  const onVisibility = () => {
    if (document.hidden) {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
        lastFrameAt = 0
      }
      return
    }
    if (!winBlurred && isMatrixAmbienceActive() && !rafId) {
      if (wave?.active() && isMotionAllowed()) rafId = window.requestAnimationFrame(tick)
      else if (refreshBase) scheduleSingleDraw()
    }
  }

  const onWinBlur = () => {
    winBlurred = true
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
      lastFrameAt = 0
    }
  }

  const onWinFocus = () => {
    winBlurred = false
    if (!document.hidden && isMatrixAmbienceActive() && !rafId) {
      if (wave?.active() && isMotionAllowed()) rafId = window.requestAnimationFrame(tick)
      else if (refreshBase) scheduleSingleDraw()
    }
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !isMatrixAmbienceActive() || !isMotionAllowed() || document.hidden || winBlurred) return
    if (!isAmbientBackgroundTarget(e.target, e.clientX, e.clientY)) return
    const now = performance.now()
    if (lastClickAt > 0 && now - lastClickAt < RIPPLE_THROTTLE_MS) return
    lastClickAt = now

    const pair = getOrCreateLayer()
    if (!pair) return
    refreshTheme()
    syncGrid(pair.canvas)
    if (!wave) return

    const col = Math.floor(e.clientX / CELL_W)
    const row = Math.floor(e.clientY / CELL_H)
    wave.disturb(col, row, { duration: 0.42, frequency: 6.0, radius: 34, amplitude: 1.35 })
    wave.disturb(col, row, { delay: 0.04, duration: 0.52, frequency: 4.4, radius: 52, amplitude: 0.95 })
    pair.canvas.dataset.active = 'true'
    pair.canvas.dataset.lastX = String(Math.round(e.clientX))
    pair.canvas.dataset.lastY = String(Math.round(e.clientY))

    if (!rafId) {
      lastFrameAt = now
      rafId = window.requestAnimationFrame(tick)
    }
  }

  const onResize = () => {
    if (isMatrixAmbienceActive() && (widthCss !== window.innerWidth || heightCss !== window.innerHeight)) {
      scheduleSingleDraw()
    }
  }

  const stopBodyObserver = subscribeDomMutations((records) => {
    let relevant = false
    for (const r of records) {
      if (r.type === 'attributes' && r.target === document.body) {
        const a = r.attributeName
        if (a === 'data-bloom-variant' || a === 'data-ds-dark-theme' || a === 'data-bloom-ambience-dark' || a === 'data-bloom-ambience-light' || a === 'data-bloom-motion' || a === 'data-bloom-glass') {
          relevant = true
          break
        }
      }
    }
    if (!relevant) return
    if (!isMatrixAmbienceActive()) {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
        lastFrameAt = 0
      }
      scheduleSingleDraw()
      return
    }
    if (!rafId) scheduleSingleDraw()
    else refreshTheme()
  })

  document.addEventListener('visibilitychange', onVisibility)
  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('blur', onWinBlur)
  window.addEventListener('focus', onWinFocus)
  scheduleSingleDraw()

  const dispose = () => {
    document.removeEventListener('visibilitychange', onVisibility)
    document.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('blur', onWinBlur)
    window.removeEventListener('focus', onWinFocus)
    stopBodyObserver()
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    wave?.clear()
    const layer = document.getElementById(RIPPLES_ID)
    if (layer) {
      const cv = layer.querySelector<HTMLCanvasElement>('canvas.dsh-bloom-ripple-canvas')
      if (cv) { cv.width = 0; cv.height = 0 }
      if (ownsLayer) layer.remove()
    }
    if (disposeCurrent === dispose) disposeCurrent = undefined
  }
  disposeCurrent = dispose
  return dispose
}
