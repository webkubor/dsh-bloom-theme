/**
 * 深浅外观 —— 把深浅状态**交还宿主**，面板只做入口。
 *
 * ## 为什么不再自己写 body 属性（2026-11-04 改，v0.24.0）
 *
 * v0.23.0 及之前，本文件自己改 `document.body` 上的 `data-ds-dark-theme`，
 * 并把模式存进 localStorage。功能上能切，但它跟宿主是**两个真源**：
 *
 *   - 宿主 `dsh-client-ui-layout` 的 ThemePresenter 才是 `data-ds-dark-theme`
 *     的合法持有者。它在每次 `theme/change` 时把属性 set/remove，
 *     插件自己写的值在宿主下一次快照时会**被无声覆盖**。
 *   - 插件的 dispose（重载、切换 profile）如果不清属性，界面会卡在深色；
 *     宿主调研里 `dsh-dream-skin` 明确因为这个坑选择不碰这个属性。
 *   - 设置面板里的深浅选中态跟插件的 localStorage 档位各说各话。
 *
 * 宿主其实有正规 API（`dsh-client-ui-theme` 提供 `ctx.theme`）：
 *   · `getTheme()` → 不可变快照，`active.colorScheme` 是解析后的明暗
 *   · `setTheme('light' | 'dark' | 'system')` → 唯一的用户偏好写入口，
 *     宿主自己持久化，自己广播 `theme/change`
 *   · `register(def)` / `overrideTokens(source, tokens)` → 主题与 token 覆盖层
 *
 * 所以现在：**状态归宿主，面板只调 `ctx.theme.setTheme()`**。
 * 插件不读也不写 `data-ds-dark-theme`，不存自己的模式档位。
 *
 * ## 兼容旧宿主
 *
 * 宿主 0.2.0 之前没有 `ctx.theme`。那时插件退回自己写 body 属性
 * （`applyMode`），并在 localStorage 留档 —— 保证老宿主上深浅切换仍然可用。
 * 一旦发现宿主提供了 theme 服务，就走宿主路径，旧档位不再参与。
 */

import { isMotionAllowed } from './dom.js'

/** 深浅模式：与宿主 `ctx.theme.setTheme()` 接受的偏好值一一对应。 */
export type AppearanceMode = 'light' | 'dark' | 'system'
export type SweepOrigin = { x: number; y: number }

/**
 * 旧宿主的本地档位键。只在**没有**宿主 theme 服务时使用。
 *
 * 新宿主上这个键不再被读写 —— 模式由宿主的 settings scope 持久化
 * （`$DSH_HOME/cordis.patch.yml`），插件不再有第二份真源。
 */
const LEGACY_MODE_KEY = 'bloom-appearance-mode'

/**
 * 宿主 theme 服务的最小契约面。
 *
 * 只声明我们真用到的四个方法，不依赖具体实现 —— 不同宿主版本
 * （以及测试替身）只要满足这个形状就能用。
 */
export interface HostThemeService {
  getTheme?: () => { preference?: string; active?: { colorScheme?: string } }
  setTheme?: (id: string) => void
}

/**
 * 「外观变了」的订阅回调。宿主 theme/change 会调它。
 *
 * 2026-11-21（owner：「深色浅色跟随系统，这太垃圾了」）：
 * 之前插件只调 `setTheme()` 写偏好，却**从不订阅** `theme/change`。
 * 后果是：用户在系统里切深浅时，宿主把 body 属性和 token 都换好了，
 * 但插件这边 —— 面板里的 ☀/🌙/🖥 选中态、基于 `currentIsDark()` 的
 * 氛围层选择、设置页里的深浅相关样式 —— 全部停留在旧值，
 * 界面看起来「跟系统没关系」。订阅之后，系统切换会立刻传播到插件。
 */
export type AppearanceChangeListener = (isDark: boolean) => void

/** 插件当前持有的宿主 theme 服务（由 client.ts 在 apply 时注入）。 */
let hostTheme: HostThemeService | null = null

/** 外观变化订阅者（面板、氛围层、设置页各自注册）。 */
const changeListeners = new Set<AppearanceChangeListener>()

/**
 * 订阅外观变化（宿主 theme/change → 这里）。
 *
 * @returns 取消订阅函数。
 */
export function onAppearanceChange(listener: AppearanceChangeListener): () => void {
  changeListeners.add(listener)
  return () => { changeListeners.delete(listener) }
}

/** 把当前深浅广播给订阅者（宿主事件或本地应用后调用）。 */
export function notifyAppearanceChange(): void {
  const isDark = currentIsDark()
  for (const listener of changeListeners) {
    try { listener(isDark) } catch { /* 单个订阅者出错不影响其他 */ }
  }
}

/**
 * 记住宿主的 theme 服务。
 *
 * @returns 一个函数，把服务清回 null —— 宿主卸载该服务时用。
 */
export function bindHostTheme(service: HostThemeService | null): () => void {
  hostTheme = service ?? null
  return () => {
    if (hostTheme === service) hostTheme = null
  }
}

/** 宿主 theme 服务是否可用（可用就走宿主路径）。 */
function hasHostTheme(): boolean {
  return !!(hostTheme && typeof hostTheme.setTheme === 'function')
}

/**
 * 把深浅模式应用到 body 属性 —— **只在没有宿主 theme 服务时走**。
 *
 * 新宿主上这条路径完全不执行：深浅由宿主的 ThemePresenter 写属性。
 */
/** Whether the legacy path, not the host, wrote the current dark attribute. */
let legacyOwnsScheme = false

/** The host boot script marks <html> before plugins load when it owns the scheme. */
function hostBootOwnsScheme(): boolean {
  return !!document.documentElement.dataset.dsThemeSource
}

function applyModeLegacy(mode: AppearanceMode): void {
  legacyOwnsScheme = true
  if (mode === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    document.body.toggleAttribute('data-ds-dark-theme', prefersDark)
  } else {
    document.body.toggleAttribute('data-ds-dark-theme', mode === 'dark')
  }
}

/** 读旧宿主的本地档位；无存档或值非法回退 system。 */
function readLegacyMode(): AppearanceMode {
  try {
    const stored = localStorage.getItem(LEGACY_MODE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {}
  return 'system'
}

/**
 * 当前模式。
 *
 * 有宿主服务时读宿主的偏好（`preference`）—— 这才是用户真正选的那一档，
 * 「跟随系统」在宿主里也是一档（preference='system'），而不是「当前正好是深色」。
 * 没有宿主服务时读旧档位。
 */
export function readStoredMode(): AppearanceMode {
  if (hasHostTheme()) {
    try {
      const pref = hostTheme?.getTheme?.()?.preference
      if (pref === 'light' || pref === 'dark' || pref === 'system') return pref
    } catch {}
    return 'system'
  }
  return readLegacyMode()
}

/**
 * 切换深浅模式。
 *
 * 有宿主服务时调 `ctx.theme.setTheme()`：宿主自己持久化、自己广播
 * `theme/change`、自己更新 body 属性 —— 插件不插手。
 * 没有宿主服务时退回旧的本地路径。
 */
function resolveTargetDark(mode: AppearanceMode): boolean {
  if (mode === 'dark') return true
  if (mode === 'light') return false
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false
}

function buildWavePolygon(cx: number, cy: number, r: number, phase: number, amp: number, steps = 96): string {
  const pts: string[] = []
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const wobble =
      Math.sin(a * 5 + phase) * 0.55 +
      Math.sin(a * 8 - phase * 1.4) * 0.3 +
      Math.cos(a * 13 + phase * 0.8) * 0.15
    const rr = Math.max(0, r + wobble * amp)
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)}px ${(cy + Math.sin(a) * rr).toFixed(1)}px`)
  }
  return pts.join(', ')
}

let activeSweepCleanup: (() => void) | null = null

function runThemeSweep(applyChange: () => void, targetDark: boolean, origin?: SweepOrigin): void {
  activeSweepCleanup?.()
  const doc = typeof document !== 'undefined' ? document : null
  const startVT = (doc as (Document & { startViewTransition?: (cb: () => void) => any }) | null)?.startViewTransition
  if (!origin || !doc || typeof startVT !== 'function' || !isMotionAllowed() || targetDark === currentIsDark()) {
    applyChange()
    return
  }
  const root = doc.documentElement
  const vw = window.innerWidth || 1280
  const vh = window.innerHeight || 800
  const x = Math.max(0, Math.min(vw, origin.x))
  const y = Math.max(0, Math.min(vh, origin.y))
  const maxR = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 80
  const dir = targetDark ? 'to-dark' : 'to-light'
  root.setAttribute('data-bloom-sweep', dir)

  let waveEl: HTMLElement | null = null
  let hairEl: HTMLElement | null = null
  let dynStyle: HTMLStyleElement | null = null
  let rafId = 0

  const cleanup = () => {
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0 }
    root.removeAttribute('data-bloom-sweep')
    waveEl?.remove()
    hairEl?.remove()
    dynStyle?.remove()
    if (activeSweepCleanup === cleanup) activeSweepCleanup = null
  }
  activeSweepCleanup = cleanup

  try {
    waveEl = doc.createElement('div')
    waveEl.className = 'dsh-bloom-sweep-wave'
    waveEl.dataset.dir = dir
    doc.body?.appendChild(waveEl)

    hairEl = doc.createElement('div')
    hairEl.className = 'dsh-bloom-sweep-hair'
    hairEl.dataset.dir = dir
    doc.body?.appendChild(hairEl)

    dynStyle = doc.createElement('style')
    dynStyle.id = 'dsh-bloom-vt-dyn'
    doc.head?.appendChild(dynStyle)

    const transition = startVT.call(doc, () => {
      applyChange()
    })
    transition?.ready?.then(() => {
      const duration = 720
      const startAt = performance.now()
      const step = (now: number) => {
        const raw = Math.min(1, (now - startAt) / duration)
        const ease = 1 - Math.pow(1 - raw, 3)
        const r = ease * maxR
        const phase = raw * 3.8
        const amp = Math.sin(raw * Math.PI) * 20
        const band = 36 + Math.sin(raw * Math.PI) * 48
        const outer = buildWavePolygon(x, y, r + band * 0.45, phase, amp)
        const inner = buildWavePolygon(x, y, Math.max(0, r - band * 0.55), phase, amp * 0.85)
        const cut = buildWavePolygon(x, y, r, phase, amp)
        const hairInner = buildWavePolygon(x, y, Math.max(0, r - 2.5), phase, amp)

        if (dynStyle) {
          dynStyle.textContent =
            `html[data-bloom-sweep]::view-transition-new(root){clip-path:polygon(${cut});}` +
            `html[data-bloom-sweep]::view-transition-new(dsh-bloom-sweep-wave){clip-path:polygon(evenodd,${outer},${inner});}` +
            `html[data-bloom-sweep]::view-transition-new(dsh-bloom-sweep-hair){clip-path:polygon(evenodd,${cut},${hairInner});}`
        }
        if (raw < 1) rafId = window.requestAnimationFrame(step)
      }
      rafId = window.requestAnimationFrame(step)
    }).catch(() => {})
    Promise.resolve(transition?.finished).finally(cleanup)
  } catch {
    cleanup()
    applyChange()
  }
}

export function setMode(mode: AppearanceMode, origin?: SweepOrigin): void {
  const targetDark = resolveTargetDark(mode)
  const applyChange = () => {
    if (hasHostTheme()) {
      try {
        hostTheme?.setTheme?.(mode)
        // 宿主会广播 theme/change，广播里会带上新的深浅；这里也先本地通知一次，
        // 让面板立刻响应（宿主要等到自己的 resolve 流程走完才广播）。
        notifyAppearanceChange()
        return
      } catch {
        // 宿主 setTheme 失败（老版本签名不同）：落到旧路径，别让切换变成死键。
      }
    }
    applyModeLegacy(mode)
    try { localStorage.setItem(LEGACY_MODE_KEY, mode) } catch {}
    notifyAppearanceChange()
  }
  runThemeSweep(applyChange, targetDark, origin)
}

let legacyMq: MediaQueryList | null = null
let legacyMqHandler: (() => void) | null = null

export function clearAppearanceSync(): void {
  if (legacyMq && legacyMqHandler) {
    legacyMq.removeEventListener('change', legacyMqHandler)
    legacyMq = null
    legacyMqHandler = null
  }
}

/**
 * 启动时对齐深浅状态。
 *
 * 有宿主服务时**什么都不用做** —— 宿主在插件之前就 boot 完了，属性早就是对的。
 * 这里只做一件防御性的事：万一快照还没到（例如插件先于 ui-layout materialize），
 * 就按宿主的当前偏好补一次，让首屏不闪。
 *
 * 没有宿主服务时，走旧路径：重放本地档位，并在「跟随系统」下监听 OS 偏好变化。
 */
export function initAppearanceSync(): void {
  if (hasHostTheme()) {
    clearAppearanceSync()
    syncHostScheme()
    return
  }
  clearAppearanceSync()
  if (hostBootOwnsScheme()) return
  applyModeLegacy(readLegacyMode())
  legacyMq = window.matchMedia('(prefers-color-scheme: dark)')
  legacyMqHandler = () => {
    if (readLegacyMode() === 'system') applyModeLegacy('system')
  }
  legacyMq.addEventListener('change', legacyMqHandler)
}

/**
 * 宿主快照已就绪时，确保 body 属性与宿主偏好一致。
 *
 * ⚠️ 只在**属性缺失且偏好是深色**时补写。深色 → 属性在；浅色 → 属性不在。
 * 插件不该在宿主之外造一个「清属性」的动作 —— 那正是 v0.23.0 之前的病根。
 */
function syncHostScheme(): void {
  try {
    const snapshot = hostTheme?.getTheme?.()
    const scheme = snapshot?.active?.colorScheme
    if (scheme === 'dark' && !document.body.hasAttribute('data-ds-dark-theme')) {
      document.body.setAttribute('data-ds-dark-theme', '')
    } else if (scheme === 'light' && legacyOwnsScheme) {
      // Only retract an attribute the legacy fallback wrote before the host bound.
      document.body.removeAttribute('data-ds-dark-theme')
    }
    if (scheme === 'dark' || scheme === 'light') legacyOwnsScheme = false
  } catch {}
}

/**
 * 当前是否深色。
 *
 * 有宿主服务时读宿主的 `active.colorScheme`（解析后的结果）；
 * 没有时读 body 属性（旧路径自己写的那份）。
 */
export function currentIsDark(): boolean {
  if (hasHostTheme()) {
    try {
      const scheme = hostTheme?.getTheme?.()?.active?.colorScheme
      if (scheme === 'dark' || scheme === 'light') return scheme === 'dark'
    } catch {}
  }
  return document.body.hasAttribute('data-ds-dark-theme')
}

/**
 * 宿主服务是否提供了 theme —— 供 UI 决定深浅行是否可用。
 *
 * 没有宿主服务时（老宿主），面板仍可显示深浅行，走的是本地路径。
 */
export function hasThemeSupport(): boolean {
  return hasHostTheme()
}
