/** 秋季落叶：枫叶与银杏的画法。 */
export function drawMapleLeaf(ctx: CanvasRenderingContext2D, size: number): void {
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

export function drawGinkgoLeaf(ctx: CanvasRenderingContext2D, size: number): void {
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
