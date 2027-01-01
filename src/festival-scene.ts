/**
 * 传统节日框沿微景彩蛋绘制器（独立模块，不撑大 season-scene.ts）。
 * 命中传统节日（或在「节日效果」里指定）时绘制，和四季微景叠加。
 */
import type { FestivalId } from './solar-festival.js'

export function seededRand(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function buildFestivalFallHTML(festival: FestivalId, compact = false): string {
  const rand = seededRand(festival.charCodeAt(0) * 7919 + festival.length * 131 + (compact ? 29 : 11))
  if (festival === 'chuxi' || festival === 'spring_festival' || festival === 'new_year') {
    const tints = ['#e63946', '#f4a261', '#d97706', '#ff6b6b', '#fbbf24']
    const n = compact ? 8 : 16
    return Array.from({ length: n }, (_, i) => {
      const left = (5 + rand() * 90).toFixed(1)
      const size = (4.2 + rand() * 3.4).toFixed(1)
      const dur = (3.0 + rand() * 2.6).toFixed(1)
      const delay = (-rand() * 5.8).toFixed(1)
      const drift = (-16 + rand() * 32).toFixed(0)
      return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints[i % tints.length]}"></i>`
    }).join('')
  }
  if (festival === 'lantern' || festival === 'mid_autumn' || festival === 'qixi') {
    const n = compact ? 6 : 11
    return Array.from({ length: n }, (_, i) => {
      const left = (6 + rand() * 88).toFixed(1)
      const top = (14 + rand() * 56).toFixed(1)
      const size = (5.5 + rand() * 4.5).toFixed(1)
      const dur = (3.4 + rand() * 3.0).toFixed(1)
      const delay = (-rand() * 6).toFixed(1)
      const cls = festival === 'qixi' && i % 2 === 0 ? 'ss-firefly ss-firefly--jade' : 'ss-firefly'
      return `<i class="${cls}" style="left:${left}%;top:${top}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s"></i>`
    }).join('')
  }
  const tints = festival === 'dragon_boat' ? ['#78d8a4', '#a8ecc4', '#ffd97d'] : ['#b6e8c6', '#d8f4e2', '#e4f0ff']
  const n = compact ? 6 : 10
  return Array.from({ length: n }, (_, i) => {
    const left = (6 + rand() * 88).toFixed(1)
    const size = (4.2 + rand() * 2.8).toFixed(1)
    const dur = (3.2 + rand() * 2.6).toFixed(1)
    const delay = (-rand() * 5.5).toFixed(1)
    const drift = (8 + rand() * 20).toFixed(0)
    return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints[i % tints.length]}"></i>`
  }).join('')
}

/** 灯笼：红绸圆鼓身、竹骨随弧度收拢、灯芯从里面透光，上下金口加流苏。 */
export function drawLantern(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, dark: boolean): void {
  const rx = r * 1.12
  const ry = r * 0.9
  ctx.save()
  ctx.translate(x, y)
  ctx.lineCap = 'butt'

  const halo = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 2)
  halo.addColorStop(0, dark ? 'rgba(255, 120, 60, 0.26)' : 'rgba(240, 110, 60, 0.16)')
  halo.addColorStop(1, 'rgba(255, 110, 50, 0)')
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(0, 0, r * 2, 0, Math.PI * 2)
  ctx.fill()

  const silk = ctx.createRadialGradient(0, r * 0.22, r * 0.08, 0, 0, rx)
  silk.addColorStop(0, '#ffc76a')
  silk.addColorStop(0.28, '#f8693a')
  silk.addColorStop(0.62, '#d2261f')
  silk.addColorStop(1, '#7c0d10')
  ctx.fillStyle = silk
  ctx.beginPath()
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
  ctx.fill()

  // 竹骨按球面经线分布，越靠边越密
  ctx.lineWidth = Math.max(0.5, r * 0.035)
  ctx.strokeStyle = 'rgba(92, 8, 8, 0.5)'
  for (const turn of [0.28, 0.56, 0.84, 1.12, 1.4]) {
    ctx.beginPath()
    ctx.ellipse(0, 0, rx * Math.sin(turn), ry, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  const sheen = ctx.createRadialGradient(-rx * 0.4, -ry * 0.5, 0, -rx * 0.4, -ry * 0.5, r * 0.55)
  sheen.addColorStop(0, 'rgba(255, 232, 210, 0.36)')
  sheen.addColorStop(1, 'rgba(255, 232, 210, 0)')
  ctx.fillStyle = sheen
  ctx.beginPath()
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
  ctx.fill()

  const half = r * 0.44
  const brass = ctx.createLinearGradient(-half, 0, half, 0)
  brass.addColorStop(0, '#7d4d0c')
  brass.addColorStop(0.35, '#ffe39a')
  brass.addColorStop(0.6, '#dba038')
  brass.addColorStop(1, '#6f420a')
  ctx.fillStyle = brass
  const lip = r * 0.2
  for (const top of [-ry - lip * 0.5, ry - lip * 0.5]) {
    ctx.beginPath()
    ctx.roundRect(-half, top, half * 2, lip, lip * 0.35)
    ctx.fill()
  }

  const knot = ry + lip * 0.5
  ctx.lineWidth = Math.max(0.5, r * 0.045)
  for (let i = -4; i <= 4; i++) {
    ctx.strokeStyle = i % 2 === 0 ? '#c9241f' : '#8f1414'
    ctx.beginPath()
    ctx.moveTo(i * r * 0.03, knot)
    ctx.quadraticCurveTo(i * r * 0.055, knot + r * 0.4, i * r * 0.06, knot + r * (0.86 - Math.abs(i) * 0.02))
    ctx.stroke()
  }
  ctx.fillStyle = brass
  ctx.fillRect(-r * 0.13, knot + r * 0.16, r * 0.26, r * 0.1)
  ctx.restore()
}

/** 灯笼肩头的积雪，冬天才有。 */
function drawSnowCap(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, dark: boolean): void {
  const snow = ctx.createLinearGradient(0, y - r * 1.15, 0, y - r * 0.5)
  snow.addColorStop(0, '#ffffff')
  snow.addColorStop(1, dark ? '#c9dcf2' : '#b4cce6')
  ctx.fillStyle = snow
  ctx.beginPath()
  ctx.moveTo(x - r * 0.84, y - r * 0.55)
  ctx.quadraticCurveTo(x - r * 0.66, y - r * 1.04, x - r * 0.4, y - r * 1.06)
  ctx.quadraticCurveTo(x, y - r * 1.3, x + r * 0.4, y - r * 1.06)
  ctx.quadraticCurveTo(x + r * 0.66, y - r * 1.04, x + r * 0.84, y - r * 0.55)
  ctx.quadraticCurveTo(x + r * 0.62, y - r * 0.6, x + r * 0.5, y - r * 0.72)
  ctx.quadraticCurveTo(x + r * 0.28, y - r * 0.52, x + r * 0.06, y - r * 0.74)
  ctx.quadraticCurveTo(x - r * 0.2, y - r * 0.56, x - r * 0.42, y - r * 0.72)
  ctx.quadraticCurveTo(x - r * 0.62, y - r * 0.56, x - r * 0.84, y - r * 0.55)
  ctx.fill()
}

/** 右上角一条金绳，挂灯笼；鞭炮在侧栏边沿（sidebar-festoon.ts）。 */
function drawFestoon(ctx: CanvasRenderingContext2D, w: number, y0: number, dark: boolean, snowy: boolean): void {
  const roomy = w > 340
  const right = w - 8
  const left = right - (roomy ? 110 : 62)
  const top = y0 - 72
  const sag = 12
  const ropeY = (x: number) => {
    const t = (x - left) / (right - left)
    return top + 4 * sag * t * (1 - t)
  }
  const hang = (x: number, r: number) => {
    const cy = ropeY(x) + r + 7
    ctx.beginPath()
    ctx.moveTo(x, ropeY(x))
    ctx.lineTo(x, cy - r * 0.9)
    ctx.stroke()
    drawLantern(ctx, x, cy, r, dark)
    if (snowy) drawSnowCap(ctx, x, cy, r, dark)
  }
  ctx.strokeStyle = dark ? 'rgba(255, 214, 124, 0.72)' : 'rgba(190, 104, 20, 0.72)'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(left, top)
  ctx.quadraticCurveTo((left + right) / 2, top + 2 * sag, right, top)
  ctx.stroke()
  hang(right - 30, 17)
  if (roomy) hang(right - 78, 14)
}

export function drawFestivalCrown(
  ctx: CanvasRenderingContext2D,
  w: number,
  crownH: number,
  festival: FestivalId,
  dark: boolean,
  snowy = false,
): void {
  const y0 = crownH - 1
  ctx.save()
  ctx.lineCap = 'round'

  if (festival === 'chuxi' || festival === 'spring_festival' || festival === 'new_year') {
    // 全部挂在右侧，左侧留给输入框上方的工具条
    drawFestoon(ctx, w, y0, dark, snowy)
    ctx.restore()
    return
  }

  if (festival === 'lantern') {
    // 元宵：几盏暖琥珀孔明灯缓缓升起（避开左侧输入框工具条）
    const spots = w > 340 ? [[0.58, 24, 8], [0.76, 18, 7], [0.90, 22, 7.5]] : [[0.22, 22, 7.5], [0.78, 22, 7.5]]
    for (const [u, h, r] of spots) {
      const cx = w * u
      const cy = y0 - h
      const g = ctx.createRadialGradient(cx, cy + 2, 1, cx, cy, r * 2.1)
      g.addColorStop(0, 'rgba(255, 224, 132, 0.85)')
      g.addColorStop(0.5, 'rgba(255, 168, 76, 0.45)')
      g.addColorStop(1, 'rgba(255, 140, 60, 0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = dark ? '#ffcf70' : '#e69b38'
      ctx.beginPath()
      ctx.roundRect(cx - r * 0.65, cy - r * 0.85, r * 1.3, r * 1.45, [r * 0.5, r * 0.5, 2, 2])
      ctx.fill()
    }
    ctx.restore()
    return
  }

  if (festival === 'mid_autumn') {
    // 中秋：暖金满月 + 轻云 + 点点金桂
    const mx = w - Math.min(62, w * 0.16)
    const my = y0 - 24
    const glow = ctx.createRadialGradient(mx, my, 4, mx, my, 24)
    glow.addColorStop(0, 'rgba(255, 232, 152, 0.96)')
    glow.addColorStop(0.45, 'rgba(255, 214, 118, 0.42)')
    glow.addColorStop(1, 'rgba(255, 200, 96, 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(mx, my, 24, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = dark ? '#ffe699' : '#eab644'
    ctx.beginPath()
    ctx.arc(mx, my, 10.5, 0, Math.PI * 2)
    ctx.fill()

    // 左侧桂花小枝与点点金桂
    ctx.strokeStyle = dark ? 'rgba(132, 198, 138, 0.85)' : 'rgba(68, 136, 82, 0.84)'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(18, y0)
    ctx.quadraticCurveTo(56, y0 - 22, 106, y0 - 14)
    ctx.stroke()
    ctx.fillStyle = dark ? '#ffe078' : '#e0a21c'
    for (const [ox, oy] of [[44, 14], [52, 18], [68, 20], [76, 16], [92, 16], [98, 13]]) {
      ctx.beginPath()
      ctx.arc(ox, y0 - oy, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
    return
  }

  if (festival === 'dragon_boat') {
    // 端午：青翠粽叶 + 碧绿水波
    ctx.strokeStyle = dark ? 'rgba(116, 224, 186, 0.46)' : 'rgba(46, 152, 118, 0.42)'
    ctx.lineWidth = 1.2
    for (const u of [0.24, 0.5, 0.76]) {
      ctx.beginPath()
      ctx.ellipse(w * u, y0, 24, 4.2, 0, Math.PI, Math.PI * 2)
      ctx.stroke()
    }
    const drawLeafCluster = (bx: number, dir: 1 | -1) => {
      for (const [ang, len] of [[-0.45, 32], [-0.85, 26], [-0.18, 24]] as const) {
        ctx.save()
        ctx.translate(bx, y0)
        ctx.rotate(dir === 1 ? ang : Math.PI - ang)
        ctx.fillStyle = dark ? 'rgba(84, 192, 138, 0.86)' : 'rgba(48, 142, 92, 0.84)'
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.quadraticCurveTo(len * 0.5, -5.5, len, 0)
        ctx.quadraticCurveTo(len * 0.5, 5.5, 0, 0)
        ctx.fill()
        ctx.restore()
      }
    }
    drawLeafCluster(26, 1)
    drawLeafCluster(w - 26, -1)
    ctx.restore()
    return
  }

  // 七夕 / 清明 / 重阳：星桥微光或嫩柳青枝
  const accent = festival === 'qixi'
    ? (dark ? 'rgba(208, 176, 255, 0.68)' : 'rgba(138, 98, 214, 0.58)')
    : (dark ? 'rgba(142, 214, 158, 0.76)' : 'rgba(72, 148, 92, 0.74)')
  ctx.strokeStyle = accent
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(20, y0 - 4)
  ctx.quadraticCurveTo(w * 0.5, y0 - 30, w - 20, y0 - 4)
  ctx.stroke()
  ctx.restore()
}
