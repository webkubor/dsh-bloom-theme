/**
 * 四季边框局部装饰层（零常驻 rAF，绝不全屏飘落）：
 *   仅锚定在输入框上沿（及打开时的外观下拉面板上沿）上方 72px 局部区域：
 *   - 冬：框上方局部落雪 + 框沿慢慢积起柔和雪层（封顶 15.5px，发送轻抖落）
 *   - 春：框沿抽出中国风青枝、新芽与小桃花 + 框上方几片轻落花瓣
 *   - 夏：框沿一角青荷嫩苞与水波微漪 + 框上方几只轻盈流萤
 *   - 秋：框上方局部飘落朱砂枫叶与金银杏叶 + 框沿缓慢叠起几片落叶
 */
import { ARIA_MODAL, scrollMoves, subscribeDomMutations, watchModals } from './dom-observer.js'
import { watchAnchorMove } from './switcher-layout.js'
import { readFrostEnabled } from './dom.js'
import { isGlassOff } from './glass.js'
import { resolveSeason, type Season } from './season.js'
import { resolveFestival, type FestivalId } from './solar-festival.js'
import { buildFestivalFallHTML, drawFestivalCrown, seededRand } from './festival-scene.js'

export const SEASON_SCENE_ID = 'dsh-bloom-season-scene'

const CARD_SEL = 'div[class*="_composer"] div[class*="_card"]'
const SEAT_CARD_SEL = '[data-composer-seat] div[class*="_card"]'
const MENU_SEL = '.dsh-bloom-menu[data-open="true"]'
const WATCH_TARGETS = [CARD_SEL, SEAT_CARD_SEL, MENU_SEL, '#' + SEASON_SCENE_ID].join(', ')

const SNOW_BINS = 72
const SNOW_MAX_H = 15.5
const LOCAL_H = 88
const CROWN_H = 48
const FESTIVAL_CROWN_H = 80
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
    return a === 'data-bloom-frost' || a === 'data-bloom-glass' || a === 'data-bloom-season-choice' || a === 'data-bloom-season-override' ||
      a === 'data-bloom-festival-override' || a === 'data-bloom-festival-choice' || a === 'data-bloom-motion' || a === 'data-ds-dark-theme' || a === 'data-open'
  }
  for (const node of record.addedNodes) {
    if (node instanceof Element && (node.matches(WATCH_TARGETS) || node.querySelector(WATCH_TARGETS))) return true
  }
  return false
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
    const tints = ['#ff8fb8', '#ffb3d1', '#ff6b9d', '#ffd6e8', '#ffeef5']
    const n = compact ? 10 : 24
    return Array.from({ length: n }, (_, i) => {
      const left = (2 + rand() * 96).toFixed(1)
      const size = (5.6 + rand() * 4.4).toFixed(1)
      const dur = (2.8 + rand() * 2.6).toFixed(1)
      const delay = (-rand() * 5.6).toFixed(1)
      const drift = (14 + rand() * 36).toFixed(0)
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
  const n = compact ? 6 : 12
  return Array.from({ length: n }, (_, i) => {
    const left = (6 + rand() * 88).toFixed(1)
    const top = (14 + rand() * 56).toFixed(1)
    const size = (6 + rand() * 5).toFixed(1)
    const dur = (3.4 + rand() * 3.0).toFixed(1)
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
  const g = Math.max(0.25, Math.min(1, growth))
  const y0 = CROWN_H - 1
  const rand = seededRand(Math.round(w) * 131 + 2027)

  const stemDark = dark ? 'rgba(92, 168, 114, 0.90)' : 'rgba(48, 118, 68, 0.88)'
  const stemLight = dark ? 'rgba(138, 214, 152, 0.92)' : 'rgba(74, 156, 92, 0.88)'
  const leafColors = dark
    ? ['rgba(104, 192, 128, 0.88)', 'rgba(136, 218, 150, 0.90)', 'rgba(168, 232, 162, 0.86)']
    : ['rgba(62, 146, 86, 0.86)', 'rgba(88, 174, 104, 0.88)', 'rgba(122, 194, 112, 0.84)']
  const grassColors = dark
    ? ['rgba(78, 164, 104, 0.78)', 'rgba(116, 206, 134, 0.86)', 'rgba(156, 228, 148, 0.84)']
    : ['rgba(52, 132, 74, 0.78)', 'rgba(82, 166, 96, 0.86)', 'rgba(118, 192, 108, 0.82)']
  const flowerColors = dark
    ? ['#ffb8d2', '#ffe07d', '#fff4e6', '#d5c0ff', '#ff9db8']
    : ['#e66e98', '#e5aa24', '#fff7e8', '#987ce0', '#ef82a4']
  const flowerCore = dark ? '#ffe680' : '#d98a18'

  const drawLeaf = (x: number, y: number, ang: number, len: number, ci: number) => {
    if (len < 2) return
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(ang)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(len * 0.45, -len * 0.4, len, 0)
    ctx.quadraticCurveTo(len * 0.45, len * 0.4, 0, 0)
    ctx.fillStyle = leafColors[ci % leafColors.length]
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(len * 0.14, 0)
    ctx.lineTo(len * 0.82, 0)
    ctx.strokeStyle = dark ? 'rgba(220, 255, 226, 0.42)' : 'rgba(255, 255, 240, 0.42)'
    ctx.lineWidth = 0.7
    ctx.stroke()
    ctx.restore()
  }

  const drawBlossom = (x: number, y: number, r: number, color: string, petals = 5) => {
    if (r < 1.5) return
    ctx.save()
    ctx.translate(x, y)
    ctx.fillStyle = color
    for (let k = 0; k < petals; k++) {
      const a = (k * Math.PI * 2) / petals - Math.PI / 2
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76, r * 0.58, r * 0.42, a, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.beginPath()
    ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2)
    ctx.fillStyle = flowerCore
    ctx.fill()
    ctx.restore()
  }

  ctx.save()
  ctx.lineCap = 'round'

  // 1. 框沿青草坪（左侧 0..38% 压低避开输入框上方工作区/模式工具条，右侧充分舒展）
  const bladeCount = Math.max(28, Math.min(110, Math.floor((w - 20) / 6.2)))
  for (let i = 0; i < bladeCount; i++) {
    const u = (i + 0.3 + rand() * 0.4) / bladeCount
    const bx = 10 + u * (w - 20)
    const h = (8 + rand() * 14) * (1 + 0.38 * Math.pow(Math.abs(u - 0.5) * 2, 1.5)) * (w > 340 && u < 0.38 ? 0.38 : 1) * g
    const sway = (rand() - 0.5) * 11
    ctx.beginPath()
    ctx.moveTo(bx, y0 + 1)
    ctx.quadraticCurveTo(bx + sway * 0.45, y0 - h * 0.55, bx + sway, y0 - h)
    ctx.strokeStyle = grassColors[i % grassColors.length]
    ctx.lineWidth = i % 3 === 0 ? 1.85 : 1.35
    ctx.stroke()
  }

  // 2. 左右两侧枝繁叶茂的青藤花枝（大面积舒展叶片与桃花）
  const drawBranch = (startX: number, dir: 1 | -1, span: number, archH: number) => {
    const s = span * g
    const h = archH * g
    const x1 = startX + dir * s * 0.28
    const y1 = y0 - h * 0.85
    const x2 = startX + dir * s * 0.66
    const y2 = y0 - h * 1.08
    const x3 = startX + dir * s
    const y3 = y0 - h * 0.56

    ctx.beginPath()
    ctx.moveTo(startX, y0)
    ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3)
    ctx.strokeStyle = stemDark
    ctx.lineWidth = 2.2
    ctx.stroke()

    const ptAt = (t: number): [number, number] => {
      const mt = 1 - t
      const px = mt * mt * mt * startX + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x3
      const py = mt * mt * mt * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y3
      return [px, py]
    }

    const leafStops = [0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88, 0.98]
    for (let idx = 0; idx < leafStops.length; idx++) {
      const [px, py] = ptAt(leafStops[idx])
      const baseAng = dir === 1 ? -0.58 : -Math.PI + 0.58
      const len = (11 + (idx % 3) * 3.5) * g
      drawLeaf(px, py, baseAng + (idx % 2 === 0 ? -0.45 : 0.48) * dir, len, idx)
      if (idx % 2 === 1) drawLeaf(px, py, baseAng - 0.85 * dir, len * 0.85, idx + 1)
    }

    for (const [t, r, ci] of [[0.24, 6.8, 0], [0.42, 8.2, 4], [0.58, 7.6, 0], [0.74, 8.6, 1], [0.90, 6.4, 4]] as const) {
      const [px, py] = ptAt(t)
      drawBlossom(px, py - 2.5, r * g, flowerColors[ci], 5)
      drawBlossom(px + dir * 7, py - 6.5, r * 0.68 * g, flowerColors[(ci + 1) % flowerColors.length], 5)
    }
  }

  if (w > 340) drawBranch(w - 14, -1, Math.min(340, w * 0.52), 38)
  else { drawBranch(14, 1, Math.min(140, w * 0.45), 28); drawBranch(w - 14, -1, Math.min(140, w * 0.45), 28) }
  const flowerCount = Math.max(7, Math.min(16, Math.floor(w / 46)))
  for (let i = 0; i < flowerCount; i++) {
    const startU = w > 340 ? 0.40 : 0.08
    const u = startU + ((i + 0.2 + rand() * 0.6) / flowerCount) * (0.94 - startU)
    const fx = w * u
    const fh = (12 + rand() * 14) * g
    const lean = (rand() - 0.5) * 8
    ctx.beginPath()
    ctx.moveTo(fx, y0)
    ctx.quadraticCurveTo(fx + lean * 0.4, y0 - fh * 0.55, fx + lean, y0 - fh)
    ctx.strokeStyle = stemLight
    ctx.lineWidth = 1.25
    ctx.stroke()
    drawLeaf(fx + lean * 0.45, y0 - fh * 0.46, lean >= 0 ? -0.6 : -2.5, 8.5 * g, i)
    const r = (3.4 + rand() * 2.4) * g
    drawBlossom(fx + lean, y0 - fh, r, flowerColors[i % flowerColors.length], i % 3 === 0 ? 6 : 5)
  }
  ctx.restore()
}

function drawSummerCrown(ctx: CanvasRenderingContext2D, w: number, dark: boolean): void {
  const y0 = CROWN_H - 1
  const padDark = dark ? 'rgba(52, 146, 112, 0.84)' : 'rgba(38, 126, 92, 0.82)'
  const padMid = dark ? 'rgba(78, 184, 142, 0.86)' : 'rgba(58, 158, 118, 0.84)'
  const padRim = dark ? 'rgba(156, 238, 206, 0.78)' : 'rgba(104, 196, 158, 0.76)'
  const stemColor = dark ? 'rgba(106, 202, 160, 0.88)' : 'rgba(52, 144, 104, 0.86)'
  const petalOuter = dark ? '#ff8fb1' : '#e4628d'
  const petalMid = dark ? '#ffb8ce' : '#f28eb0'
  const petalInner = dark ? '#ffe6ee' : '#ffd8e4'
  const coreGold = dark ? '#ffe074' : '#e6a81c'

  const drawLotusPad = (cx: number, cy: number, rx: number, ry: number, tilt: number, highlight = false) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(tilt)
    const grad = ctx.createRadialGradient(-rx * 0.2, -ry * 0.3, 1, 0, 0, rx)
    grad.addColorStop(0, highlight ? padMid : padDark)
    grad.addColorStop(1, padDark)
    ctx.fillStyle = grad
    ctx.strokeStyle = padRim
    ctx.lineWidth = 1.05
    ctx.beginPath()
    ctx.ellipse(0, 0, rx, ry, 0, 0.16, Math.PI * 2 - 0.16)
    ctx.lineTo(0, 0)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    // 叶脉与小露珠
    ctx.strokeStyle = dark ? 'rgba(182, 248, 222, 0.34)' : 'rgba(220, 255, 238, 0.36)'
    ctx.lineWidth = 0.75
    for (const a of [-2.4, -1.7, -1.0, -0.4, 0.5, 1.3, 2.2]) {
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(Math.cos(a) * rx * 0.78, Math.sin(a) * ry * 0.78)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(235, 255, 250, 0.85)'
    ctx.beginPath()
    ctx.arc(-rx * 0.28, -ry * 0.22, 1.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const drawLotusFlower = (x: number, y: number, scale: number) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(scale, scale)
    const drawPetal = (ang: number, len: number, wid: number, fill: string) => {
      ctx.save()
      ctx.rotate(ang)
      ctx.fillStyle = fill
      ctx.beginPath()
      ctx.moveTo(0, 2)
      ctx.quadraticCurveTo(wid, -len * 0.45, 0, -len)
      ctx.quadraticCurveTo(-wid, -len * 0.45, 0, 2)
      ctx.fill()
      ctx.restore()
    }
    drawPetal(-0.92, 13, 4.4, petalOuter)
    drawPetal(0.92, 13, 4.4, petalOuter)
    drawPetal(-0.54, 15.5, 5.0, petalMid)
    drawPetal(0.54, 15.5, 5.0, petalMid)
    drawPetal(-0.22, 16.5, 4.8, petalInner)
    drawPetal(0.22, 16.5, 4.8, petalInner)
    drawPetal(0, 17.5, 4.4, petalInner)

    ctx.fillStyle = coreGold
    ctx.beginPath()
    ctx.ellipse(0, -3.5, 3.6, 2.2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const drawLotusBud = (baseX: number, topX: number, topY: number, tilt: number) => {
    ctx.beginPath()
    ctx.moveTo(baseX, y0)
    ctx.quadraticCurveTo((baseX + topX) * 0.5, (y0 + topY) * 0.52, topX, topY)
    ctx.strokeStyle = stemColor
    ctx.lineWidth = 1.6
    ctx.stroke()

    ctx.save()
    ctx.translate(topX, topY)
    ctx.rotate(tilt)
    ctx.fillStyle = petalOuter
    ctx.beginPath()
    ctx.moveTo(0, -10.5)
    ctx.quadraticCurveTo(6.4, -2.5, 3.8, 5)
    ctx.quadraticCurveTo(0, 7, -3.8, 5)
    ctx.quadraticCurveTo(-6.4, -2.5, 0, -10.5)
    ctx.fill()
    ctx.fillStyle = petalInner
    ctx.beginPath()
    ctx.moveTo(0, -8.8)
    ctx.quadraticCurveTo(2.8, -2, 1.7, 4)
    ctx.quadraticCurveTo(0, 5.2, -1.7, 4)
    ctx.quadraticCurveTo(-2.8, -2, 0, -8.8)
    ctx.fill()
    ctx.restore()
  }

  ctx.save()
  ctx.lineCap = 'round'

  // 1. 框沿夏日水波纹与微光
  ctx.strokeStyle = dark ? 'rgba(130, 236, 206, 0.34)' : 'rgba(48, 162, 134, 0.34)'
  ctx.lineWidth = 1.15
  const rippleSpots = w > 320 ? [[0.24, 24], [0.46, 30], [0.68, 22], [0.84, 18]] : [[0.34, 20], [0.66, 18]]
  for (const [u, rad] of rippleSpots) {
    ctx.beginPath()
    ctx.ellipse(w * u, y0, rad, 4.2, 0, Math.PI, Math.PI * 2)
    ctx.stroke()
  }

  // 2. 左侧青荷簇 + 盛开粉荷
  drawLotusPad(48, y0 - 7, 28, 9.5, -0.1, false)
  drawLotusPad(26, y0 - 4, 20, 7.2, 0.08, true)
  drawLotusPad(78, y0 - 4.5, 19, 6.8, -0.06, true)
  ctx.beginPath()
  ctx.moveTo(52, y0)
  ctx.quadraticCurveTo(47, y0 - 16, 44, y0 - 25)
  ctx.strokeStyle = stemColor
  ctx.lineWidth = 1.8
  ctx.stroke()
  drawLotusFlower(44, y0 - 24, 0.92)

  // 3. 右侧层叠荷叶 + 盛开主荷 + 含苞嫩荷
  const rx = w - 54
  drawLotusPad(rx - 18, y0 - 8, 30, 10, -0.08, false)
  drawLotusPad(rx + 18, y0 - 6, 24, 8.2, 0.1, true)
  drawLotusPad(rx - 44, y0 - 4.5, 18, 6.2, -0.12, true)
  ctx.beginPath()
  ctx.moveTo(rx - 12, y0)
  ctx.quadraticCurveTo(rx - 18, y0 - 17, rx - 14, y0 - 27)
  ctx.strokeStyle = stemColor
  ctx.lineWidth = 1.9
  ctx.stroke()
  drawLotusFlower(rx - 14, y0 - 26, 1.05)
  drawLotusBud(rx + 8, rx + 20, y0 - 24, 0.24)

  // 4. 宽输入框中部补一簇小荷叶与花苞，整条框沿饱满连贯
  if (w > 380) {
    const mx = w * 0.52
    drawLotusPad(mx - 12, y0 - 5.5, 22, 7.6, -0.06, true)
    drawLotusPad(mx + 16, y0 - 4, 16, 5.6, 0.09, false)
    drawLotusBud(mx + 2, mx - 5, y0 - 21, -0.18)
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
  let stopMove: (() => void) | undefined
  let targetsDirty = true
  let activeSeason: Season | null = null
  let activeFestival: FestivalId | null = null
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
    const h = activeFestival ? FESTIVAL_CROWN_H : CROWN_H
    const key = `${Math.round(rect.left)}:${Math.round(rect.top)}:${w}:${h}`
    if (key !== slot.lastKey) {
      slot.lastKey = key
      slot.box.style.left = `${rect.left.toFixed(1)}px`
      slot.box.style.top = `${(rect.top - LOCAL_H + 2).toFixed(1)}px`
      slot.box.style.width = `${w}px`
      slot.box.style.height = `${LOCAL_H}px`
      slot.crown.style.width = `${w}px`
      slot.crown.style.height = `${h}px`
      slot.crown.width = Math.round(w * dpr)
      slot.crown.height = Math.round(h * dpr)
    }
    const ctx = slot.crown.getContext('2d')
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const dark = document.body?.hasAttribute('data-ds-dark-theme') ?? true
      if (activeFestival) drawFestivalCrown(ctx, w, h, activeFestival, dark)
      else if (activeSeason === 'winter') drawSnowCrown(ctx, w, snowProfile, dark, slot.compact ? 0.62 : 1)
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

  const seedSeason = (season: Season, festival: FestivalId | null) => {
    activeSeason = season
    activeFestival = festival
    stopTimer()
    const warmup = document.body?.hasAttribute('data-bloom-season-warmup') ?? false
    const reduced = isReducedMotion()
    const fallHtml = (c: boolean) => reduced ? '' : (festival ? buildFestivalFallHTML(festival, c) : buildLocalFallHTML(season, c))
    if (composerSlot) composerSlot.fall.innerHTML = fallHtml(false)
    if (menuSlot) menuSlot.fall.innerHTML = fallHtml(true)
    if (festival) return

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
    const festival = resolveFestival()
    if ((!readFrostEnabled() && !festival) || isGlassOff() || modalOpen || document.hidden) {
      if (!wrap.hidden) wrap.hidden = true
      return
    }

    if (refresh) {
      targetsDirty = false
      const card = findComposerCard()
      if (observedCard !== card) {
        stopMove?.()
        stopMove = undefined
        observedCard = card
        if (card) stopMove = watchAnchorMove(card, () => { if (!disposed && !wrap?.hidden) repaintBoth() })
      }
    }

    const season = resolveSeason()
    if (season !== activeSeason || festival !== activeFestival) seedSeason(season, festival)
    wrap.dataset.bloomSeason = season
    if (festival) wrap.dataset.bloomFestival = festival
    else delete wrap.dataset.bloomFestival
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
  document.addEventListener('transitionend', repaintBoth, { passive: true, capture: true })
  document.addEventListener('visibilitychange', sync)

  sync()

  const dispose = () => {
    disposed = true
    stopTimer()
    modals.dispose()
    stopDomObserver()
    stopMove?.()
    stopMove = undefined
    observedCard = null
    window.removeEventListener('resize', onResize)
    window.removeEventListener('scroll', onScroll, true)
    document.removeEventListener('transitionend', repaintBoth, true)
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
