/** 玻璃材质偏好、旧值迁移与无障碍降级。 */
import { STORAGE_KEY } from './meta.js'

/** 用户可选的四种材质；off 是「关掉玻璃」，性能兜底档。 */
export type GlassMaterial = 'frosted' | 'matte' | 'liquid' | 'off'
/** auto 是「让 Bloom 挑」的默认档；深浅一致解析成液态玻璃。 */
export type GlassMode = 'auto' | GlassMaterial
/**
 * 生效材质。用户选 off 与系统无障碍降级都落到 solid，共用同一套 CSS。
 *
 * ⚠️ 不用 `solid` 当用户选项：它 2026-11-07（d56e2a1）之前是真实的旧选项，
 * 之后迁移到 frosted。重新启用同名值会让那批老存档从 frosted 变成「全关」，
 * 是行为倒退。off 是新值，CSS 侧仍写 data-bloom-glass="solid"。
 */
export type EffectiveGlassMode = 'frosted' | 'matte' | 'liquid' | 'solid'

const KEY = `${STORAGE_KEY}-glass-mode`

/** 面板选项：毛玻璃、磨砂玻璃、液态玻璃、关闭玻璃。 */
export const GLASS_MODES: GlassMaterial[] = ['frosted', 'matte', 'liquid', 'off']

let cached: GlassMode | undefined
let needsMigration = false

function normalizeGlassMode(value: unknown): GlassMode {
  switch (value) {
    case 'frosted':
    case 'matte':
    case 'liquid':
    case 'off': return value
    case 'glass': return 'liquid'
    case 'soft': return 'matte'
    case 'solid': return 'frosted'
    default: return 'auto'
  }
}

/** 读取并解析旧值；不在读取时写入存储。 */
export function readGlassMode(): GlassMode {
  if (cached !== undefined) return cached
  let value: string | null = null
  try { value = localStorage.getItem(KEY) } catch {}
  cached = normalizeGlassMode(value)
  needsMigration = value === 'glass' || value === 'soft' || value === 'solid'
  return cached
}

/** 保存标准材质 ID；存储不可用时仍保留本次会话选择。 */
export function writeGlassMode(mode: GlassMode): void {
  cached = normalizeGlassMode(mode)
  needsMigration = false
  try { localStorage.setItem(KEY, cached) } catch {}
  applyGlassMode()
}

/** 显式材质写入 body；auto 留给 CSS 按媒体查询解析。off 落成 CSS 认的 solid。 */
export function applyGlassMode(): void {
  const mode = readGlassMode()
  if (mode === 'auto') {
    document.body.removeAttribute('data-bloom-glass')
  } else {
    document.body.setAttribute('data-bloom-glass', mode === 'off' ? 'solid' : mode)
  }
}

function matchesMedia(query: string): boolean {
  try { return window.matchMedia(query).matches } catch { return false }
}

/**
 * 返回与 CSS 一致的生效材质；高对比和强制颜色优先。
 *
 * ## auto 不随深浅变（2026-11-07 修正）
 *
 * 材质是**一个与配色方案无关的用户偏好**：用户挑的是「液态玻璃」这件事，
 * 不是「浅色时液态、深色时毛玻璃」这件事。之前 auto 按 `currentIsDark()`
 * 在深色下发 frosted，等于同一个偏好跨深浅给出两种材质 —— 切一次外观
 * 手感就变了，而且深浅两套的「自动」本来也不是用户表达过的选择。
 *
 * 现在 auto 在深浅都解析成 liquid；只有系统无障碍降级（强制颜色、
 * 高对比、降低透明度）才强制 solid —— 那是系统要求，不是用户偏好。
 */
export function effectiveGlassMode(): EffectiveGlassMode {
  if (matchesMedia('(forced-colors: active)') || matchesMedia('(prefers-contrast: more)')) return 'solid'
  const mode = readGlassMode()
  if (mode === 'off') return 'solid'
  if (mode !== 'auto') return mode
  if (systemPrefersReducedTransparency()) return 'solid'
  return 'liquid'
}

/** 背景、四季微景等装饰在「关闭玻璃」和高对比下都不画。 */
export function isGlassOff(): boolean {
  return document.body?.dataset.bloomGlass === 'solid' || matchesMedia('(forced-colors: active)') || matchesMedia('(prefers-contrast: more)')
}

/** 系统是否要求降低透明度。 */
export function systemPrefersReducedTransparency(): boolean {
  return matchesMedia('(prefers-reduced-transparency: reduce)')
}

/** 初始化时归一旧存档、应用材质并注册可解绑的系统偏好监听。 */
export function initGlassMode(): () => void {
  const mode = readGlassMode()
  if (needsMigration) {
    try { localStorage.setItem(KEY, mode); needsMigration = false } catch {}
  }
  applyGlassMode()
  let mq: MediaQueryList | null = null
  try { mq = window.matchMedia('(prefers-reduced-transparency: reduce)') } catch {}
  if (!mq) return () => {}
  const onChange = () => {
    if (readGlassMode() === 'auto') applyGlassMode()
  }
  mq.addEventListener('change', onChange)
  return () => mq?.removeEventListener('change', onChange)
}
