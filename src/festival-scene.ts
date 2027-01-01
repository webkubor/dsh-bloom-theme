/**
 * 传统节日框沿微景彩蛋绘制器（独立模块，不撑大 season-scene.ts）。
 * 仅在命中传统节日且「四季微景」为自动（或显式 data-bloom-festival-override）时绘制。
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
    const tints = ['#ffd97d', '#ff7b6b', '#ffbe5c', '#ffe8a8']
    const n = compact ? 7 : 14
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

function drawLantern(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, dark: boolean): void {
  ctx.save()
  ctx.translate(x, y)
  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 2.2)
  glow.addColorStop(0, dark ? 'rgba(255, 192, 92, 0.42)' : 'rgba(240, 118, 72, 0.28)')
  glow.addColorStop(1, 'rgba(255, 160, 80, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0, 0, r * 2.2, 0, Math.PI * 2)
  ctx.fill()

  const body = ctx.createLinearGradient(-r, -r, r, r)
  body.addColorStop(0, '#ff6b57')
  body.addColorStop(0.55, '#d9382e')
  body.addColorStop(1, '#a8221c')
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.ellipse(0, 0, r * 1.05, r * 0.85, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(255, 218, 128, 0.72)'
  ctx.lineWidth = 0.9
  ctx.beginPath()
  ctx.ellipse(0, 0, r * 0.52, r * 0.84, 0, 0, Math.PI * 2)
  ctx.stroke()

  // 金色灯帽与底穗
  ctx.fillStyle = '#f6c85f'
  ctx.fillRect(-r * 0.42, -r * 0.96, r * 0.84, 2.2)
  ctx.fillRect(-r * 0.36, r * 0.78, r * 0.72, 2.0)
  ctx.strokeStyle = '#ffd573'
  ctx.lineWidth = 1.15
  ctx.beginPath()
  ctx.moveTo(0, r * 0.96)
  ctx.lineTo(0, r * 1.48)
  ctx.stroke()
  ctx.restore()
}

export function drawFestivalCrown(
  ctx: CanvasRenderingContext2D,
  w: number,
  crownH: number,
  festival: FestivalId,
  dark: boolean,
): void {
  const y0 = crownH - 1
  ctx.save()
  ctx.lineCap = 'round'

  if (festival === 'chuxi' || festival === 'spring_festival') {
    // 两侧朱红金穗小灯笼 + 框沿暖金喜庆彩弧
    const lx = Math.min(54, w * 0.14)
    const rx = w - lx
    ctx.strokeStyle = dark ? 'rgba(255, 214, 124, 0.42)' : 'rgba(216, 124, 48, 0.40)'
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(lx, y0 - 28)
    ctx.quadraticCurveTo(w * 0.5, y0 - 10, rx, y0 - 28)
    ctx.stroke()

    drawLantern(ctx, lx, y0 - 20, 8.5, dark)
    drawLantern(ctx, rx, y0 - 20, 8.5, dark)
    if (w > 340) {
      drawLantern(ctx, lx + 34, y0 - 14, 5.8, dark)
      drawLantern(ctx, rx - 34, y0 - 14, 5.8, dark)
    }
    ctx.restore()
    return
  }

  if (festival === 'new_year') {
    // 元旦：避开输入框左上角工作区/模式工具条，将星芒落在右侧留白区
    const bursts = w > 340 ? [[0.58, 26, 11], [0.76, 18, 8.5], [0.91, 24, 10]] : [[0.2, 22, 9], [0.8, 22, 9]]
    const gold = dark ? '#ffe07d' : '#d9931e'
    const coral = dark ? '#ff94a8' : '#df5c7a'
    for (const [u, h, r] of bursts) {
      const cx = w * u
      const cy = y0 - h
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2
        ctx.strokeStyle = i % 2 === 0 ? gold : coral
        ctx.lineWidth = 1.25
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * 2.5, cy + Math.sin(a) * 2.5)
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
        ctx.stroke()
      }
      ctx.fillStyle = '#fff5cf'
      ctx.beginPath()
      ctx.arc(cx, cy, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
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
