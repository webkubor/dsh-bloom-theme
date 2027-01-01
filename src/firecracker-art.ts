/** 鞭炮串绘制：炮身按圆柱打光，密排在引线两侧，整串沿竖边左右盘绕。 */
import { seededRand } from './festival-scene.js'

export const POP_SPAN_MS = 2600
export const REGROW_MS = 700
const SCRAP_MS = 1100
export const SHOW_MS = POP_SPAN_MS + SCRAP_MS + REGROW_MS

const STEP = 4.6
const LENGTH = 14
const GIRTH = 5.4
const SWING = 7
const COIL = 96
const SCRAPS = ['#e0332a', '#b81a18', '#f2604a', '#f3c567']

interface Cracker { x: number; y: number; angle: number; shade: number; order: number }
interface Scrap { x: number; y: number; vx: number; vy: number; spin: number; size: number; color: string; order: number }
export interface CrackerString { crackers: Cracker[]; scraps: Scrap[]; rope: [number, number][]; sprites: HTMLCanvasElement[] }

function crackerSprite(shade: number, scale: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = Math.ceil((LENGTH + 4) * scale)
  sprite.height = Math.ceil((GIRTH + 2) * scale)
  const ctx = sprite.getContext('2d')
  if (!ctx) return sprite
  ctx.scale(scale, scale)
  ctx.translate(1, 1)
  const round = (stops: [number, string][]) => {
    const fill = ctx.createLinearGradient(0, 0, 0, GIRTH)
    for (const [at, color] of stops) fill.addColorStop(at, color)
    return fill
  }
  const body = round([[0, '#a81617'], [0.26, '#ff6a55'], [0.44, '#e42d24'], [0.76, '#b91717'], [1, '#6a090a']])
  const foil = round([[0, '#8a5a12'], [0.28, '#ffe9a6'], [0.5, '#e5ac3c'], [1, '#6b3f08']])
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.roundRect(0, 0, LENGTH, GIRTH, 1.1)
  ctx.fill()
  ctx.fillStyle = foil
  ctx.fillRect(LENGTH - 3.4, 0, 1.5, GIRTH)
  // 外端封口的泥面
  ctx.fillStyle = '#7a1210'
  ctx.beginPath()
  ctx.ellipse(LENGTH, GIRTH / 2, 1.3, GIRTH / 2, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#d8b48a'
  ctx.beginPath()
  ctx.ellipse(LENGTH + 0.15, GIRTH / 2, 0.8, GIRTH / 2 - 0.9, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalCompositeOperation = 'source-atop'
  ctx.fillStyle = `rgba(40, 0, 0, ${shade})`
  ctx.fillRect(-1, -1, LENGTH + 4, GIRTH + 2)
  return sprite
}

export function layoutCrackers(height: number, scale: number): CrackerString {
  const rand = seededRand(20270101)
  const xAt = (y: number) => Math.sin((y / COIL) * Math.PI * 2) * SWING
  const rope: [number, number][] = []
  const crackers: Cracker[] = []
  const scraps: Scrap[] = []
  const last = height - 24
  for (let y = 0; y <= height - 6; y += 3) rope.push([xAt(y), y])
  for (let y = 12; y < last; y += STEP) {
    const order = (last - y) / last
    const lean = Math.atan2(xAt(y + 1) - xAt(y), 1)
    for (const side of [-1, 1]) {
      const droop = 0.5 + rand() * 0.42
      crackers.push({
        x: xAt(y) + side * 0.8,
        y: y + (side === 1 ? STEP / 2 : 0),
        angle: (side === 1 ? droop : Math.PI - droop) - lean,
        shade: Math.floor(rand() * 3),
        order,
      })
    }
    for (let i = 0; i < 2; i++) {
      scraps.push({
        x: xAt(y), y,
        vx: (rand() - 0.5) * 150, vy: -30 - rand() * 90, spin: (rand() - 0.5) * 16,
        size: 1.6 + rand() * 2.4, color: SCRAPS[Math.floor(rand() * SCRAPS.length)], order,
      })
    }
  }
  return { crackers, scraps, rope, sprites: [0, 0.09, 0.18].map((shade) => crackerSprite(shade, scale)) }
}

/** elapsed 为点燃后的毫秒数；null 表示没点燃。坐标原点在竖边顶端。 */
export function paintCrackers(ctx: CanvasRenderingContext2D, string: CrackerString, elapsed: number | null): void {
  const regrow = elapsed === null ? 1 : Math.max(0, (elapsed - POP_SPAN_MS - SCRAP_MS) / REGROW_MS)
  const burnt = (order: number) => elapsed !== null && regrow === 0 && elapsed >= order * POP_SPAN_MS
  ctx.save()
  ctx.globalAlpha = regrow || 1
  ctx.lineCap = 'round'
  for (const [color, width] of [['#5a0a0a', 5], ['#d9a441', 1]] as const) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    const bottom = string.rope.length * 3
    for (const [x, y] of string.rope) if (!burnt((bottom - y) / bottom)) ctx.lineTo(x, y)
    ctx.stroke()
  }
  // 自下而上画，上面的炮压住下面的
  for (let i = string.crackers.length - 1; i >= 0; i--) {
    const { x, y, angle, shade, order } = string.crackers[i]
    if (burnt(order)) continue
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    // 光从上方来：左侧的炮转过半圈后要翻回来
    if (Math.cos(angle) < 0) ctx.scale(1, -1)
    ctx.shadowColor = 'rgba(40, 0, 0, .4)'
    ctx.shadowBlur = 1.5
    ctx.shadowOffsetY = 1
    ctx.drawImage(string.sprites[shade], 0, -GIRTH / 2 - 1, LENGTH + 4, GIRTH + 2)
    ctx.restore()
  }
  ctx.restore()
  if (elapsed !== null && regrow === 0) paintBlast(ctx, string, elapsed)
}

function paintBlast(ctx: CanvasRenderingContext2D, string: CrackerString, elapsed: number): void {
  ctx.save()
  for (const { x, y, vx, vy, spin, size, color, order } of string.scraps) {
    const age = elapsed - order * POP_SPAN_MS
    if (age < 0 || age > SCRAP_MS) continue
    const t = age / 1000
    ctx.save()
    ctx.globalAlpha = Math.min(1, (1 - age / SCRAP_MS) * 2)
    ctx.translate(x + vx * t * (1 - t * 0.35), y + vy * t + 190 * t * t)
    ctx.rotate(spin * t)
    ctx.scale(1, Math.abs(Math.cos(spin * t * 1.7)) * 0.8 + 0.2)
    ctx.fillStyle = color
    ctx.fillRect(-size / 2, -size / 2, size, size * 1.3)
    ctx.restore()
  }
  for (const { x, y, angle, order } of string.crackers) {
    const age = elapsed - order * POP_SPAN_MS
    if (age < 0 || age > 420) continue
    const cx = x + Math.cos(angle) * 9
    const cy = y + Math.sin(angle) * 9
    const flash = age < 110
    const r = flash ? 7 + age * 0.09 : 9 + age * 0.03
    const a = flash ? 0.85 : 0.16 * (1 - age / 420)
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
    glow.addColorStop(0, flash ? `rgba(255, 250, 220, ${a})` : `rgba(176, 168, 160, ${a})`)
    glow.addColorStop(0.35, flash ? `rgba(255, 190, 70, ${a * 0.6})` : `rgba(168, 160, 154, ${a * 0.6})`)
    glow.addColorStop(1, 'rgba(200, 120, 60, 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}
