/**
 * 季节与时段感知 —— 让顶栏下拉面板的玻璃边缘随现实季节与昼夜光线变化。
 *
 *   - 冬季（12–2 月）：玻璃四周凝起细密霜花与冷银冰缘（「玻璃边上被冰霜凝住」）
 *   - 春季（3–5 月）：晨露青岚微光边
 *   - 夏季（6–8 月）：晴光棱镜折光边
 *   - 秋季（9–11 月）：琥珀暖金暮光边
 *
 * 零常驻计时器，仅在构建或每次打开面板时按当前时间计算一次；
 * 支持通过 body[data-bloom-season-override] / body[data-bloom-daypart-override] 在测试中覆盖。
 */
import { tr } from './lang.js'

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type Daypart = 'dawn' | 'day' | 'dusk' | 'night'

const SEASON_KEY: Record<Season, string> = {
  spring: '春露',
  summer: '夏晴',
  autumn: '秋珀',
  winter: '冬凝',
}

const DAYPART_KEY: Record<Daypart, string> = {
  dawn: '晨',
  day: '昼',
  dusk: '暮',
  night: '夜',
}

const SEASON_HINT_KEY: Record<Season, string> = {
  spring: '随季节与时段变化：春日晨露微光',
  summer: '随季节与时段变化：夏日晴光棱镜',
  autumn: '随季节与时段变化：秋日暖金琥珀边',
  winter: '随季节与时段变化：冬日玻璃边缘凝霜',
}

const SEASON_ICON_BODY: Record<Season, string> = {
  winter: '<path d="M6 1.2v9.6M1.8 3.6l8.4 4.8M10.2 3.6 1.8 8.4M4.8 2.1 6 3.2l1.2-1.1M4.8 9.9 6 8.8l1.2 1.1M2.3 5l1.5-.3-.5-1.4M9.7 7l-1.5.3.5 1.4M9.7 5l-1.5-.3.5-1.4M2.3 7l1.5.3-.5 1.4"/>',
  spring: '<path d="M2.2 9.4C2.4 5.2 5.4 2.4 9.8 2.2c-.2 4.4-3 7.4-7.6 7.2ZM2.2 9.4l4-4"/>',
  summer: '<circle cx="6" cy="6" r="2.2"/><path d="M6 1.2v1.3M6 9.5v1.3M1.2 6h1.3M9.5 6h1.3M2.6 2.6l.9.9M8.5 8.5l.9.9M9.4 2.6l-.9.9M3.5 8.5l-.9.9"/>',
  autumn: '<path d="M6 1.4 7.3 4l2.7-.6-1.2 2.4 1.6 1.6-3 .6V10.6H4.6V8l-3-.6 1.6-1.6L2 3.4 4.7 4Z"/>',
}

function isSeason(value: string | undefined): value is Season {
  return value === 'spring' || value === 'summer' || value === 'autumn' || value === 'winter'
}

function isDaypart(value: string | undefined): value is Daypart {
  return value === 'dawn' || value === 'day' || value === 'dusk' || value === 'night'
}

export function resolveSeason(date: Date = new Date()): Season {
  const override = typeof document !== 'undefined' ? document.body?.dataset.bloomSeasonOverride : undefined
  if (isSeason(override)) return override
  const month = date.getMonth()
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'summer'
  if (month >= 8 && month <= 10) return 'autumn'
  return 'winter'
}

export function resolveDaypart(date: Date = new Date()): Daypart {
  const override = typeof document !== 'undefined' ? document.body?.dataset.bloomDaypartOverride : undefined
  if (isDaypart(override)) return override
  const hour = date.getHours()
  if (hour >= 5 && hour < 8) return 'dawn'
  if (hour >= 8 && hour < 17) return 'day'
  if (hour >= 17 && hour < 20) return 'dusk'
  return 'night'
}

export interface SeasonSnapshot {
  season: Season
  daypart: Daypart
  label: string
  hint: string
  iconSVG: string
}

export function getSeasonSnapshot(date: Date = new Date()): SeasonSnapshot {
  const season = resolveSeason(date)
  const daypart = resolveDaypart(date)
  const label = `${tr(SEASON_KEY[season])} · ${tr(DAYPART_KEY[daypart])}`
  const hint = tr(SEASON_HINT_KEY[season])
  const iconSVG = `<svg class="dsh-bloom-season-pill__icon" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEASON_ICON_BODY[season]}</svg>`
  return { season, daypart, label, hint, iconSVG }
}

export const COMPOSER_FROST_ID = 'dsh-bloom-composer-frost'
let disposeComposerFrost: (() => void) | undefined

export function buildComposerFrostLayer(doc: Document): HTMLElement {
  const el = doc.createElement('div')
  el.id = COMPOSER_FROST_ID
  el.className = COMPOSER_FROST_ID
  el.setAttribute('aria-hidden', 'true')
  el.hidden = true
  return el
}

function findComposerCard(): HTMLElement | null {
  if (document.querySelector('[role="dialog"][aria-modal="true"]')) return null
  const card =
    document.querySelector<HTMLElement>('div[class*="_composer"] div[class*="_card"]') ??
    document.querySelector<HTMLElement>('[data-composer-seat] div[class*="_card"]')
  if (!card) return null
  const r = card.getBoundingClientRect()
  if (r.width < 120 || r.height <= 0) return null
  return card
}

export function initComposerFrost(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeComposerFrost?.()

  let disposed = false
  let ownsLayer = false
  let rafId = 0
  let lastSig = ''
  let observedCard: HTMLElement | null = null
  let ro: ResizeObserver | null = null

  const getOrCreateLayer = (): HTMLElement | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${COMPOSER_FROST_ID}`))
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
    const created = buildComposerFrostLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  const sync = () => {
    if (disposed) return
    const layer = getOrCreateLayer()
    if (!layer) return
    const card = findComposerCard()
    if (!card) {
      layer.hidden = true
      return
    }
    if (observedCard !== card && typeof ResizeObserver === 'function') {
      ro?.disconnect()
      ro = new ResizeObserver(() => scheduleSync())
      ro.observe(card)
      observedCard = card
    }
    const r = card.getBoundingClientRect()
    const radius = window.getComputedStyle(card).borderRadius || '16px'
    const snap = getSeasonSnapshot()
    const sig = `${Math.round(r.left)}:${Math.round(r.top)}:${Math.round(r.width)}:${Math.round(r.height)}:${radius}:${snap.season}:${snap.daypart}`
    if (sig !== lastSig) {
      lastSig = sig
      layer.style.left = `${r.left.toFixed(1)}px`
      layer.style.top = `${r.top.toFixed(1)}px`
      layer.style.width = `${r.width.toFixed(1)}px`
      layer.style.height = `${r.height.toFixed(1)}px`
      layer.style.borderRadius = radius
      layer.dataset.bloomSeason = snap.season
      layer.dataset.bloomDaypart = snap.daypart
    }
    layer.hidden = false
  }

  const scheduleSync = () => {
    if (rafId || disposed) return
    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      sync()
    })
  }

  const mo = new MutationObserver((records) => {
    for (const rec of records) {
      const n = rec.target
      const el = n instanceof Element ? n : n?.parentElement
      if (!el?.closest(`#${COMPOSER_FROST_ID}, #dsh-bloom-home-studio, #dsh-bloom-typing-sparks, #dsh-bloom-ripples, #dsh-bloom-sparkles`)) {
        scheduleSync()
        return
      }
    }
  })
  if (document.body) {
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-content-phase', 'hidden', 'aria-modal', 'data-bloom-season-override', 'data-bloom-daypart-override'],
    })
  }
  window.addEventListener('resize', scheduleSync, { passive: true })
  window.addEventListener('scroll', scheduleSync, { passive: true, capture: true })

  sync()

  const dispose = () => {
    disposed = true
    mo.disconnect()
    ro?.disconnect()
    ro = null
    observedCard = null
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    window.removeEventListener('resize', scheduleSync)
    window.removeEventListener('scroll', scheduleSync, true)
    for (const cur of Array.from(document.querySelectorAll<HTMLElement>(`#${COMPOSER_FROST_ID}`))) {
      if (ownsLayer && cur.closest('.dsh-bloom-overlay') === null) cur.remove()
      else cur.hidden = true
    }
    if (disposeComposerFrost === dispose) disposeComposerFrost = undefined
  }
  disposeComposerFrost = dispose
  return dispose
}
