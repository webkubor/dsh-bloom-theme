/**
 * 四季边框局部装饰层（零常驻 rAF，绝不全屏飘落）：
 *   仅锚定在输入框上沿（及打开时的外观下拉面板上沿）上方 72px 局部区域：
 *   - 冬：框上方局部落雪 + 框沿慢慢积起柔和雪层（封顶 15.5px，发送轻抖落）
 *   - 春：框沿抽出中国风青枝、新芽与小桃花 + 框上方几片轻落花瓣
 *   - 夏：框沿一角青荷嫩苞与水波微漪 + 框上方几只轻盈流萤
 *   - 秋：框上方局部飘落朱砂枫叶与金银杏叶 + 框沿缓慢叠起几片落叶
 */
import { ARIA_MODAL, scrollMoves, subscribeDomMutations, watchModals } from './dom-observer.js'
import { readFrostEnabled } from './dom.js'
import { resolveSeason, type Season } from './season.js'

export const SEASON_SCENE_ID = 'dsh-bloom-season-scene'

const CARD_SEL = 'div[class*="_composer"] div[class*="_card"]'
const SEAT_CARD_SEL = '[data-composer-seat] div[class*="_card"]'
const MENU_SEL = '.dsh-bloom-menu[data-open="true"]'
const WATCH_TARGETS = [CARD_SEL, SEAT_CARD_SEL, MENU_SEL, '#' + SEASON_SCENE_ID].join(', ')

const SNOW_BINS = 72
const SNOW_MAX_H = 15.5
const LOCAL_H = 72
const CROWN_H = 34
const MAX_REST_LEAVES = 12

interface RestLeaf {
  u: number
  offsetY: number
  size: number
  rot: number
  kind: 'maple' | 'ginkgo'
  color: string
}

let disposeScene: (() => void) | undefined

function findComposerCard(): HTMLElement | null {
  return document.querySelector<HTMLElement>(CARD_SEL) ?? document.querySelector<HTMLElement>(SEAT_CARD_SEL)
}

function findOpenMenu(): HTMLElement | null {
  return document.querySelector<HTMLElement>(MENU_SEL)
}

function isReducedMotion(): boolean {
  if (document.body?.getAttribute('data-bloom-motion') === 'reduced') return true
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function changesSceneTargets(record: MutationRecord): boolean {
  if (record.type === 'attributes') {
    const a = record.attributeName
    return a === 'data-bloom-frost' || a === 'data-bloom-season-choice' || a === 'data-bloom-season-override' ||
      a === 'data-bloom-motion' || a === 'data-ds-dark-theme' || a === 'data-open'
  }
  for (const node of record.addedNodes) {
    if (node instanceof Element && (node.matches(WATCH_TARGETS) || node.querySelector(WATCH_TARGETS))) return true
  }
  return false
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function buildLocalFallHTML(season: Season, compact = false): string {
  const rand = seededRand(season.charCodeAt(0) * 9973 + (compact ? 41 : 17))
  if (season === 'winter') {
    const n = compact ? 10 : 20
    return Array.from({ length: n }, (_, i) => {
      const left = (4 + rand() * 92).toFixed(1)
      const size = (2.2 + rand() * 2.8).toFixed(1)
      const dur = (2.8 + rand() * 2.6).toFixed(1)
      const delay = (-rand() * 5.2).toFixed(1)
      const drift = (-14 + rand() * 28).toFixed(0)
      const op = (0.55 + rand() * 0.4).toFixed(2)
      const cls = i % 4 === 0 ? 'ss-flake ss-flake--star' : 'ss-flake'
      return `<i class="${cls}" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--op:${op}"></i>`
    }).join('')
  }
  if (season === 'spring') {
    const tints = ['#ffd6e4', '#f8c2d6', '#b6e8c6', '#ffe4ee']
    const n = compact ? 5 : 9
    return Array.from({ length: n }, (_, i) => {
      const left = (6 + rand() * 88).toFixed(1)
      const size = (4.5 + rand() * 3.2).toFixed(1)
      const dur = (3.4 + rand() * 2.8).toFixed(1)
      const delay = (-rand() * 6).toFixed(1)
      const drift = (12 + rand() * 28).toFixed(0)
      return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints[i % tints.length]}"></i>`
    }).join('')
  }
  if (season === 'autumn') {
    const palette = ['#d65a3e', '#c94a36', '#e4a446', '#d88a3c', '#ebb956']
    const n = compact ? 5 : 10
    return Array.from({ length: n }, (_, i) => {
      const left = (6 + rand() * 88).toFixed(1)
      const size = (9 + rand() * 5.5).toFixed(1)
      const dur = (3.2 + rand() * 2.6).toFixed(1)
      const delay = (-rand() * 5.8).toFixed(1)
      const drift = (14 + rand() * 32).toFixed(0)
      const color = palette[i % palette.length]
      const shape = i % 2 === 0
        ? '<path d="M12 2L14.6 7.8L20.5 7.2L16.2 11.4L19.4 16L13.5 15.2L12 21L10.5 15.2L4.6 16L7.8 11.4L3.5 7.2L9.4 7.8Z"/>'
        : '<path d="M12 20C11.4 14.5 6 12 4 7.5C6.8 3.6 10.6 4.4 11.5 6.8L12 9.4L12.5 6.8C13.4 4.4 17.2 3.6 20 7.5C18 12 12.6 14.5 12 20Z"/>'
      return `<svg class="ss-leaf" viewBox="0 0 24 24" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;fill:${color}">${shape}</svg>`
    }).join('')
  }
  const n = compact ? 4 : 8
  return Array.from({ length: n }, (_, i) => {
    const left = (8 + rand() * 84).toFixed(1)
    const top = (18 + rand() * 52).toFixed(1)
    const size = (5.5 + rand() * 4.5).toFixed(1)
    const dur = (3.8 + rand() * 3.2).toFixed(1)
    const delay = (-rand() * 6).toFixed(1)
    const cls = i % 3 === 0 ? 'ss-firefly ss-firefly--jade' : 'ss-firefly'
    return `<i class="${cls}" style="left:${left}%;top:${top}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s"></i>`
  }).join('')
}

function drawMapleLeaf(ctx: CanvasRenderingContext2D, size: number): void {
  ctx.beginPath()
  ctx.moveTo(0, size * 0.9)
  ctx.lineTo(-size * 0.14, size * 0.35)
  ctx.lineTo(-size * 0.78, size * 0.38)
  ctx.lineTo(-size * 0.44, 0)
  ctx.lineTo(-size * 0.92, -size * 0.35)
  ctx.lineTo(-size * 0.32, -size * 0.36)
  ctx.lineTo(0, -size)
  ctx.lineTo(size * 0.32, -size * 0.36)
  ctx.lineTo(size * 0.92, -size * 0.35)
  ctx.lineTo(size * 0.44, 0)
  ctx.lineTo(size * 0.78, size * 0.38)
  ctx.lineTo(size * 0.14, size * 0.35)
  ctx.closePath()
  ctx.fill()
}

function drawGinkgoLeaf(ctx: CanvasRenderingContext2D, size: number): void {
  ctx.beginPath()
  ctx.moveTo(0, size * 0.85)
  ctx.quadraticCurveTo(-size * 0.15, size * 0.2, -size * 0.82, -size * 0.28)
  ctx.quadraticCurveTo(-size * 0.42, -size * 0.92, -size * 0.06, -size * 0.62)
  ctx.lineTo(0, -size * 0.28)
  ctx.lineTo(size * 0.06, -size * 0.62)
  ctx.quadraticCurveTo(size * 0.42, -size * 0.92, size * 0.82, -size * 0.28)
  ctx.quadraticCurveTo(size * 0.15, size * 0.2, 0, size * 0.85)
  ctx.closePath()
  ctx.fill()
}

function drawSnowCrown(ctx: CanvasRenderingContext2D, w: number, profile: Float32Array, dark: boolean, scale = 1): void {
  const n = profile.length
  const pad = 10
  const span = Math.max(40, w - pad * 2)
  const baseY = CROWN_H - 2
  const pts: Array<[number, number]> = []
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1)
    const edgeFade = Math.sin(Math.PI * u) ** 0.55
    const h = Math.min(SNOW_MAX_H, profile[i] * scale) * edgeFade
    pts.push([pad + u * span, baseY - h])
  }

  ctx.save()
  ctx.beginPath()
  ctx.moveTo(pad, baseY + 1)
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i]
    if (i === 0) ctx.lineTo(x, y)
    else {
      const [px, py] = pts[i - 1]
      ctx.quadraticCurveTo(px, py, (px + x) * 0.5, (py + y) * 0.5)
    }
  }
  ctx.lineTo(pad + span, baseY + 1)
  ctx.closePath()

  const grad = ctx.createLinearGradient(0, baseY - SNOW_MAX_H, 0, baseY + 2)
  if (dark) {
    grad.addColorStop(0, 'rgba(248, 252, 255, 0.94)')
    grad.addColorStop(0.65, 'rgba(220, 236, 252, 0.86)')
    grad.addColorStop(1, 'rgba(170, 204, 236, 0.40)')
  } else {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
    grad.addColorStop(0.65, 'rgba(232, 243, 253, 0.90)')
    grad.addColorStop(1, 'rgba(194, 218, 242, 0.54)')
  }
  ctx.fillStyle = grad
  ctx.shadowColor = dark ? 'rgba(180, 218, 255, 0.28)' : 'rgba(140, 178, 216, 0.26)'
  ctx.shadowBlur = 7
  ctx.fill()
  ctx.shadowBlur = 0

  ctx.beginPath()
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i]
    if (i === 0) ctx.moveTo(x, y + 0.6)
    else ctx.lineTo(x, y + 0.6)
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
  ctx.lineWidth = 1.1
  ctx.stroke()
  ctx.restore()
}

function drawSpringCrown(ctx: CanvasRenderingContext2D, w: number, growth: number, dark: boolean): void {
  const g = Math.max(0.15, Math.min(1, growth))
  const y0 = CROWN_H - 2
  const stemColor = dark ? 'rgba(134, 202, 154, 0.86)' : 'rgba(72, 134, 92, 0.84)'
  const leafFill = dark ? 'rgba(156, 224, 176, 0.82)' : 'rgba(94, 168, 114, 0.80)'
  const blossomFill = dark ? 'rgba(255, 214, 226, 0.94)' : 'rgba(232, 140, 168, 0.90)'
  const blossomCore = dark ? 'rgba(255, 236, 170, 0.96)' : 'rgba(220, 168, 62, 0.92)'

  const drawLeaf = (x: number, y: number, ang: number, len: number) => {
    if (len < 1.5) return
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(ang)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(len * 0.48, -len * 0.36, len, 0)
    ctx.quadraticCurveTo(len * 0.48, len * 0.36, 0, 0)
    ctx.fillStyle = leafFill
    ctx.fill()
    ctx.restore()
  }

  const drawBlossom = (x: number, y: number, r: number) => {
    if (r < 1.2) return
    ctx.save()
    ctx.translate(x, y)
    ctx.fillStyle = blossomFill
    for (let k = 0; k < 5; k++) {
      const a = (k * Math.PI * 2) / 5
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76, r * 0.56, r * 0.42, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.beginPath()
    ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2)
    ctx.fillStyle = blossomCore
    ctx.fill()
    ctx.restore()
  }

  ctx.save()
  ctx.lineCap = 'round'
  const lx = 22
  const lSpan = Math.min(126, w * 0.34) * g
  ctx.beginPath()
  ctx.moveTo(lx, y0)
  ctx.bezierCurveTo(lx + lSpan * 0.26, y0 - 16 * g, lx + lSpan * 0.62, y0 - 21 * g, lx + lSpan, y0 - 12 * g)
  ctx.strokeStyle = stemColor
  ctx.lineWidth = 1.8
  ctx.stroke()
  drawLeaf(lx + lSpan * 0.32, y0 - 11.5 * g, -0.72, 16 * g)
  drawLeaf(lx + lSpan * 0.54, y0 - 16 * g, -0.22, 18 * g)
  drawLeaf(lx + lSpan * 0.78, y0 - 15 * g, 0.32, 14 * g)
  drawBlossom(lx + lSpan * 0.46, y0 - 17 * g, 4.8 * Math.max(0, (g - 0.25) / 0.75))
  drawBlossom(lx + lSpan * 0.88, y0 - 13 * g, 4.1 * Math.max(0, (g - 0.4) / 0.6))

  if (w > 300) {
    const rx = w - 24
    const rSpan = Math.min(104, w * 0.22) * g
    ctx.beginPath()
    ctx.moveTo(rx, y0)
    ctx.bezierCurveTo(rx - rSpan * 0.28, y0 - 14 * g, rx - rSpan * 0.64, y0 - 18 * g, rx - rSpan, y0 - 10 * g)
    ctx.strokeStyle = stemColor
    ctx.lineWidth = 1.6
    ctx.stroke()
    drawLeaf(rx - rSpan * 0.35, y0 - 10.5 * g, -2.38, 15 * g)
    drawLeaf(rx - rSpan * 0.68, y0 - 14.5 * g, -2.76, 16 * g)
    drawBlossom(rx - rSpan * 0.56, y0 - 15.5 * g, 4.3 * Math.max(0, (g - 0.3) / 0.7))

    for (const [i, u] of [0.36, 0.52, 0.66].entries()) {
      const sx = w * u
      const sg = Math.max(0, Math.min(1, (g - i * 0.1) / 0.78))
      if (sg <= 0.05) continue
      const h = (10 + (i % 2) * 3.5) * sg
      ctx.beginPath()
      ctx.moveTo(sx, y0)
      ctx.quadraticCurveTo(sx + 1.5, y0 - h * 0.6, sx + 2, y0 - h)
      ctx.strokeStyle = stemColor
      ctx.lineWidth = 1.35
      ctx.stroke()
      drawLeaf(sx + 2, y0 - h, -0.72, 9 * sg)
      drawLeaf(sx + 2, y0 - h, -2.38, 8 * sg)
    }
  }
  ctx.restore()
}

function drawSummerCrown(ctx: CanvasRenderingContext2D, w: number, dark: boolean): void {
  const y0 = CROWN_H - 2
  const padFill = dark ? 'rgba(92, 178, 144, 0.62)' : 'rgba(56, 142, 108, 0.62)'
  const padRim = dark ? 'rgba(154, 232, 200, 0.72)' : 'rgba(84, 176, 140, 0.72)'
  const budOuter = dark ? 'rgba(255, 186, 204, 0.90)' : 'rgba(226, 118, 148, 0.88)'
  const budInner = dark ? 'rgba(255, 228, 236, 0.94)' : 'rgba(252, 194, 210, 0.92)'
  const stem = dark ? 'rgba(116, 198, 162, 0.78)' : 'rgba(64, 146, 110, 0.78)'

  ctx.save()
  ctx.lineCap = 'round'
  // 右上角一小簇青荷叶与含苞粉荷
  const rx = w - 42
  ctx.fillStyle = padFill
  ctx.strokeStyle = padRim
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.ellipse(rx - 14, y0 - 4, 20, 6.2, -0.1, Math.PI, Math.PI * 2)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  ctx.beginPath()
  ctx.ellipse(rx + 12, y0 - 2.5, 14, 4.4, 0.08, Math.PI, Math.PI * 2)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(rx - 2, y0 - 1)
  ctx.quadraticCurveTo(rx + 2, y0 - 11, rx + 5, y0 - 18)
  ctx.strokeStyle = stem
  ctx.lineWidth = 1.4
  ctx.stroke()

  ctx.save()
  ctx.translate(rx + 5, y0 - 18)
  ctx.rotate(0.18)
  ctx.fillStyle = budOuter
  ctx.beginPath()
  ctx.moveTo(0, -7)
  ctx.quadraticCurveTo(5.2, -2, 3.2, 4.2)
  ctx.quadraticCurveTo(0, 6, -3.2, 4.2)
  ctx.quadraticCurveTo(-5.2, -2, 0, -7)
  ctx.fill()
  ctx.fillStyle = budInner
  ctx.beginPath()
  ctx.moveTo(0, -5.8)
  ctx.quadraticCurveTo(2.4, -1.5, 1.4, 3.5)
  ctx.quadraticCurveTo(0, 4.5, -1.4, 3.5)
  ctx.quadraticCurveTo(-2.4, -1.5, 0, -5.8)
  ctx.fill()
  ctx.restore()

  // 框沿轻漾的几圈夏日水涟漪
  ctx.strokeStyle = dark ? 'rgba(148, 234, 208, 0.36)' : 'rgba(62, 168, 138, 0.36)'
  ctx.lineWidth = 1.1
  const spots = w > 300 ? [[0.22, 18], [0.48, 24], [0.70, 15]] : [[0.28, 16]]
  for (const [u, rad] of spots) {
    ctx.beginPath()
    ctx.ellipse(w * u, y0, rad, 3.5, 0, Math.PI, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()
}

function drawAutumnCrown(ctx: CanvasRenderingContext2D, w: number, restLeaves: readonly RestLeaf[], maxCount = MAX_REST_LEAVES): void {
  const y0 = CROWN_H - 2
  const subset = restLeaves.slice(0, maxCount)
  for (const r of subset) {
    ctx.save()
    ctx.translate(r.u * w, y0 - r.offsetY)
    ctx.rotate(r.rot)
    ctx.globalAlpha = 0.94
    ctx.fillStyle = r.color
    if (r.kind === 'maple') drawMapleLeaf(ctx, r.size)
    else drawGinkgoLeaf(ctx, r.size)
    ctx.restore()
  }
}

interface AnchorSlot {
  box: HTMLElement
  fall: HTMLElement
  crown: HTMLCanvasElement
  lastKey: string
  compact: boolean
}

function createAnchorSlot(doc: Document, compact: boolean): AnchorSlot {
  const box = doc.createElement('div')
  box.className = 'dsh-bloom-season-scene__anchor'
  box.hidden = true
  const fall = doc.createElement('div')
  fall.className = 'dsh-bloom-season-scene__fall'
  const crown = doc.createElement('canvas')
  crown.className = 'dsh-bloom-season-scene__crown'
  box.append(fall, crown)
  return { box, fall, crown, lastKey: '', compact }
}

export function buildSeasonSceneLayer(doc: Document): HTMLElement {
  const wrap = doc.createElement('div')
  wrap.id = SEASON_SCENE_ID
  wrap.className = SEASON_SCENE_ID
  wrap.setAttribute('aria-hidden', 'true')
  wrap.hidden = true
  return wrap
}

export function initSeasonScene(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeScene?.()

  let disposed = false
  let ownsLayer = false
  let wrap: HTMLElement | null = null
  let composerSlot: AnchorSlot | null = null
  let menuSlot: AnchorSlot | null = null
  let observedCard: HTMLElement | null = null
  let ro: ResizeObserver | null = null
  let targetsDirty = true
  let activeSeason: Season | null = null
  let accumTimer: number | undefined

  const snowProfile = new Float32Array(SNOW_BINS)
  let springGrowth = 0.28
  let restLeaves: RestLeaf[] = []

  const getOrCreateLayer = (): HTMLElement | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${SEASON_SCENE_ID}`))
    const preferred = matches.find((el) => el.closest('.dsh-bloom-overlay') !== null) ?? matches[0]
    if (preferred) {
      for (const el of matches) {
        if (el !== preferred) el.remove()
      }
      if (preferred.closest('.dsh-bloom-overlay') !== null) ownsLayer = false
      return preferred
    }
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const created = buildSeasonSceneLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  const ensureSlots = () => {
    if (!wrap) return
    if (!composerSlot || !composerSlot.box.isConnected) {
      composerSlot = createAnchorSlot(document, false)
      wrap.appendChild(composerSlot.box)
    }
    if (!menuSlot || !menuSlot.box.isConnected) {
      menuSlot = createAnchorSlot(document, true)
      menuSlot.box.style.zIndex = '82'
      wrap.appendChild(menuSlot.box)
    }
  }

  const stopTimer = () => {
    if (accumTimer !== undefined) {
      window.clearInterval(accumTimer)
      accumTimer = undefined
    }
  }

  const renderSlot = (slot: AnchorSlot | null, rect: DOMRect | null) => {
    if (!slot || !activeSeason) return
    if (!rect || rect.width < 120 || rect.height <= 0) {
      if (!slot.box.hidden) slot.box.hidden = true
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(rect.width)
    const key = `${Math.round(rect.left)}:${Math.round(rect.top)}:${w}`
    if (key !== slot.lastKey) {
      slot.lastKey = key
      slot.box.style.left = `${rect.left.toFixed(1)}px`
      slot.box.style.top = `${(rect.top - LOCAL_H + 2).toFixed(1)}px`
      slot.box.style.width = `${w}px`
      slot.box.style.height = `${LOCAL_H}px`
      slot.crown.style.width = `${w}px`
      slot.crown.style.height = `${CROWN_H}px`
      slot.crown.width = Math.round(w * dpr)
      slot.crown.height = Math.round(CROWN_H * dpr)
    }
    const ctx = slot.crown.getContext('2d')
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, CROWN_H)
      const dark = document.body?.hasAttribute('data-ds-dark-theme') ?? true
      if (activeSeason === 'winter') drawSnowCrown(ctx, w, snowProfile, dark, slot.compact ? 0.62 : 1)
      else if (activeSeason === 'spring') drawSpringCrown(ctx, w, springGrowth, dark)
      else if (activeSeason === 'autumn') drawAutumnCrown(ctx, w, restLeaves, slot.compact ? 4 : MAX_REST_LEAVES)
      else drawSummerCrown(ctx, w, dark)
    }
    if (slot.box.hidden) slot.box.hidden = false
  }

  const repaintBoth = () => {
    renderSlot(composerSlot, observedCard?.isConnected ? observedCard.getBoundingClientRect() : null)
    const menu = findOpenMenu()
    renderSlot(menuSlot, menu?.isConnected ? menu.getBoundingClientRect() : null)
  }

  const seedSeason = (season: Season) => {
    activeSeason = season
    stopTimer()
    const warmup = document.body?.hasAttribute('data-bloom-season-warmup') ?? false
    const reduced = isReducedMotion()
    if (composerSlot) composerSlot.fall.innerHTML = reduced ? '' : buildLocalFallHTML(season, false)
    if (menuSlot) menuSlot.fall.innerHTML = reduced ? '' : buildLocalFallHTML(season, true)

    if (season === 'winter') {
      const base = warmup || reduced ? 12.2 : 3.2
      for (let i = 0; i < SNOW_BINS; i++) {
        const u = i / (SNOW_BINS - 1)
        const wave = Math.sin(u * Math.PI * 3.1) * 0.22 + Math.cos(u * Math.PI * 6.4) * 0.12
        snowProfile[i] = Math.max(1, base * (0.86 + wave))
      }
      if (!reduced && !warmup) {
        accumTimer = window.setInterval(() => {
          if (disposed || document.hidden || !observedCard?.isConnected) return
          let allFull = true
          for (let i = 0; i < SNOW_BINS; i++) {
            if (snowProfile[i] < SNOW_MAX_H - 0.5) {
              snowProfile[i] = Math.min(SNOW_MAX_H, snowProfile[i] + 0.3 + Math.random() * 0.42)
              allFull = false
            }
          }
          repaintBoth()
          if (allFull) stopTimer()
        }, 2200)
      }
    } else if (season === 'spring') {
      springGrowth = warmup || reduced ? 0.98 : 0.34
      if (!reduced && !warmup) {
        accumTimer = window.setInterval(() => {
          if (disposed || document.hidden || !observedCard?.isConnected) return
          springGrowth = Math.min(1, springGrowth + 0.08)
          repaintBoth()
          if (springGrowth >= 1) stopTimer()
        }, 2000)
      }
    } else if (season === 'autumn') {
      const palette = ['#d65a3e', '#c94a36', '#e4a446', '#d88a3c', '#ebb956']
      const rand = seededRand(20270101)
      const count = warmup || reduced ? 10 : 3
      restLeaves = Array.from({ length: count }, (_, i) => ({
        u: 0.08 + ((i + 0.5) / count) * 0.84 + (rand() - 0.5) * 0.04,
        offsetY: 2 + (i % 3) * 2.8,
        size: 6.4 + (i % 3) * 1.4,
        rot: (rand() - 0.5) * 1.3,
        kind: i % 2 === 0 ? 'maple' : 'ginkgo',
        color: palette[i % palette.length],
      }))
      if (!reduced && !warmup) {
        accumTimer = window.setInterval(() => {
          if (disposed || document.hidden || !observedCard?.isConnected) return
          if (restLeaves.length >= MAX_REST_LEAVES) { stopTimer(); return }
          const idx = restLeaves.length
          restLeaves.push({
            u: 0.08 + Math.random() * 0.84,
            offsetY: 2 + Math.random() * 6,
            size: 6.4 + (idx % 3) * 1.4,
            rot: (Math.random() - 0.5) * 1.3,
            kind: idx % 2 === 0 ? 'maple' : 'ginkgo',
            color: palette[idx % palette.length],
          })
          repaintBoth()
        }, 2600)
      }
    }
  }

  const sync = () => {
    if (disposed) return
    const refresh = targetsDirty || !wrap?.isConnected || observedCard?.isConnected === false
    if (refresh) {
      wrap = getOrCreateLayer()
      ensureSlots()
      if (composerSlot) composerSlot.lastKey = ''
      if (menuSlot) menuSlot.lastKey = ''
    }
    if (!wrap) return

    const modalOpen = Array.from(modals.elements).some((m) => m.matches(ARIA_MODAL))
    if (!readFrostEnabled() || modalOpen || document.hidden) {
      if (!wrap.hidden) wrap.hidden = true
      return
    }

    if (refresh) {
      targetsDirty = false
      const card = findComposerCard()
      if (observedCard !== card) {
        ro?.disconnect()
        observedCard = card
        if (card && typeof ResizeObserver === 'function') {
          ro ??= new ResizeObserver(() => {
            if (!disposed && !wrap?.hidden) repaintBoth()
          })
          ro.observe(card)
        }
      }
    }

    const season = resolveSeason()
    if (season !== activeSeason) seedSeason(season)
    wrap.dataset.bloomSeason = season
    if (wrap.hidden) wrap.hidden = false
    repaintBoth()
  }

  const modals = watchModals(sync)
  const stopDomObserver = subscribeDomMutations((records) => {
    for (const rec of records) {
      const n = rec.target
      const el = n instanceof Element ? n : n?.parentElement
      if (el?.closest(`#${SEASON_SCENE_ID}, #dsh-bloom-shichen-clock, #dsh-bloom-composer-frost`)) continue
      if (changesSceneTargets(rec)) {
        targetsDirty = true
        sync()
        return
      }
    }
  })

  const onResize = () => {
    if (composerSlot) composerSlot.lastKey = ''
    if (menuSlot) menuSlot.lastKey = ''
    sync()
  }
  const onScroll = (event: Event) => {
    if (observedCard && scrollMoves(event, observedCard)) repaintBoth()
  }
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true, capture: true })
  document.addEventListener('visibilitychange', sync)

  sync()

  const dispose = () => {
    disposed = true
    stopTimer()
    modals.dispose()
    stopDomObserver()
    ro?.disconnect()
    ro = null
    observedCard = null
    window.removeEventListener('resize', onResize)
    window.removeEventListener('scroll', onScroll, true)
    document.removeEventListener('visibilitychange', sync)
    for (const cur of Array.from(document.querySelectorAll<HTMLElement>(`#${SEASON_SCENE_ID}`))) {
      if (ownsLayer && cur.closest('.dsh-bloom-overlay') === null) cur.remove()
      else { cur.hidden = true; cur.replaceChildren() }
    }
    if (disposeScene === dispose) disposeScene = undefined
  }
  disposeScene = dispose
  return dispose
}
