/**
 * 季节与时段感知 —— 让顶栏下拉面板的玻璃边缘随现实季节与昼夜光线变化。
 *
 *   - 冬季（12–2 月）：玻璃四周凝起细密霜花与冷银冰缘（「玻璃边上被冰霜凝住」）
 *   - 春季（3–5 月）：晨露青岚微光边，玻璃边凝着露珠
 *   - 夏季（6–8 月）：晴光棱镜折光边，右上折出一小段彩光
 *   - 秋季（9–11 月）：琥珀暖金暮光边，光从右侧渗进来
 *
 * 默认跟随当前月份，也可以在快捷面板或设置页固定某一季，或整体关掉。
 *
 * 零常驻计时器，仅在构建或每次打开面板时按当前时间计算一次；
 * 支持通过 body[data-bloom-season-override] / body[data-bloom-daypart-override] 在测试中覆盖。
 */
import { getLang, tr } from './lang.js'
import { ARIA_MODAL, scrollMoves, subscribeDomMutations, watchModals } from './dom-observer.js'
import { watchAnchorMove } from './switcher-layout.js'
import { applyFrostEnabled, readFrostEnabled } from './dom.js'
import { STORAGE_SEASON_KEY } from './meta.js'
import { resolveCalendarMoment } from './solar-festival.js'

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

/** 十二时辰与古称，子时从 23 点起，每两小时一个。 */
const SHICHEN: readonly (readonly [string, string])[] = [
  ['子时', '夜半'], ['丑时', '鸡鸣'], ['寅时', '平旦'], ['卯时', '日出'], ['辰时', '食时'], ['巳时', '隅中'],
  ['午时', '日中'], ['未时', '日昳'], ['申时', '晡时'], ['酉时', '日入'], ['戌时', '黄昏'], ['亥时', '人定'],
]

export interface Shichen { name: string; title: string }

export function resolveShichen(date: Date = new Date()): Shichen {
  const index = Math.floor(((date.getHours() + 1) % 24) / 2)
  const [name, alias] = SHICHEN[index]
  const clock = (hour: number): string => `${String((hour + 24) % 24).padStart(2, '0')}:00`
  return { name: tr(name), title: `${tr(name)} · ${tr(alias)} ${clock(index * 2 - 1)}–${clock(index * 2 + 1)}` }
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

/** `auto` follows the calendar, a season pins it, `off` hides the edge. */
export type SeasonChoice = 'auto' | Season | 'off'
export const SEASON_CHOICES: readonly SeasonChoice[] = ['auto', 'spring', 'summer', 'autumn', 'winter', 'off']

export function readSeasonChoice(): SeasonChoice {
  if (!readFrostEnabled()) return 'off'
  // The body attribute is the live choice, so it also works when storage is blocked.
  const live = document.body?.dataset.bloomSeasonChoice
  if (isSeason(live)) return live
  return 'auto'
}

/** Apply the stored season once at startup. */
export function initSeasonChoice(): void {
  let stored: string | undefined
  try { stored = window.localStorage.getItem(STORAGE_SEASON_KEY) ?? undefined } catch { /* private mode */ }
  if (isSeason(stored)) document.body.dataset.bloomSeasonChoice = stored
  else delete document.body.dataset.bloomSeasonChoice
}

export function applySeasonChoice(choice: SeasonChoice): void {
  if (choice !== 'off') {
    if (choice === 'auto') delete document.body.dataset.bloomSeasonChoice
    else document.body.dataset.bloomSeasonChoice = choice
    try {
      if (choice === 'auto') window.localStorage.removeItem(STORAGE_SEASON_KEY)
      else window.localStorage.setItem(STORAGE_SEASON_KEY, choice)
    } catch { /* the session choice survives */ }
  }
  applyFrostEnabled(choice !== 'off')
}

const CHOICE_LABEL: Record<SeasonChoice, string> = { auto: '自动', spring: '春', summer: '夏', autumn: '秋', winter: '冬', off: '关' }
const CHOICE_TITLE: Record<SeasonChoice, string> = { auto: '跟随当前季节', spring: '春露', summer: '夏晴', autumn: '秋珀', winter: '冬凝', off: '停用' }

/** Buttons shared by the quick panel and the settings page. */
export function seasonChoiceButtons(className: string, labelClass: string): string {
  const current = readSeasonChoice()
  return SEASON_CHOICES.map((choice) => {
    const on = choice === current
    return `<button type="button" class="${className}" data-frost="${choice}" role="radio" aria-checked="${on}" data-active="${on}" title="${tr(CHOICE_TITLE[choice])}" aria-label="${tr(CHOICE_TITLE[choice])}"><span class="${labelClass}">${tr(CHOICE_LABEL[choice])}</span></button>`
  }).join('')
}

export function syncSeasonChoiceButtons(root: ParentNode): void {
  const current = readSeasonChoice()
  root.querySelectorAll<HTMLElement>('[data-frost]').forEach((button) => {
    const on = button.dataset.frost === current
    button.dataset.active = String(on)
    button.setAttribute('aria-checked', String(on))
  })
}

export function resolveSeason(date: Date = new Date()): Season {
  const override = typeof document !== 'undefined' ? document.body?.dataset.bloomSeasonOverride : undefined
  if (isSeason(override)) return override
  const chosen = typeof document !== 'undefined' ? document.body?.dataset.bloomSeasonChoice : undefined
  if (isSeason(chosen)) return chosen
  return calendarSeason(date)
}

/** 真实日期的季节。时钟和标签报的是今天，不跟装饰选项走。 */
export function calendarSeason(date: Date = new Date()): Season {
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
  /** 季节标签的内容：图标、季节名、时辰（英文界面写 Day / Night，时辰放在悬停提示里）。 */
  pillHTML: string
  pillTitle: string
}

export function getSeasonSnapshot(date: Date = new Date()): SeasonSnapshot {
  const season = resolveSeason(date)
  const daypart = resolveDaypart(date)
  const shichen = resolveShichen(date)
  const time = getLang() === 'en' ? tr(DAYPART_KEY[daypart]) : shichen.name
  const today = calendarSeason(date)
  const badge = resolveCalendarMoment(date).badge
  const iconSVG = `<svg class="dsh-bloom-season-pill__icon" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEASON_ICON_BODY[today]}</svg>`
  return {
    season,
    daypart,
    pillHTML: `<span class="dsh-bloom-season-pill__season">${iconSVG}${tr(badge?.label ?? SEASON_KEY[today])} ·</span><span data-shichen>${time}</span>`,
    pillTitle: readFrostEnabled() ? `${shichen.title}\n${tr(SEASON_HINT_KEY[season])}` : shichen.title,
  }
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

const CARD = 'div[class*="_composer"] div[class*="_card"]'
const SEAT_CARD = '[data-composer-seat] div[class*="_card"]'
export const COMPOSER_CARD = `${CARD}, ${SEAT_CARD}`
const FROST_TARGETS = `${COMPOSER_CARD}, #${COMPOSER_FROST_ID}`

export function findComposerCard(): HTMLElement | null {
  return document.querySelector<HTMLElement>(CARD) ?? document.querySelector<HTMLElement>(SEAT_CARD)
}

// Test only the changed subtrees, not the entire conversation on every update.
function changesFrostTargets(record: MutationRecord): boolean {
  if (record.type === 'attributes') return record.attributeName === 'data-bloom-frost'
  for (const node of record.addedNodes) {
    if (node instanceof Element && (node.matches(FROST_TARGETS) || node.querySelector(FROST_TARGETS))) return true
  }
  // Detached cards and layers are caught by isConnected.
  return false
}

export function initComposerFrost(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeComposerFrost?.()

  let disposed = false
  let ownsLayer = false
  let rafId = 0
  let lastSig = ''
  let targetsDirty = true
  let layer: HTMLElement | null = null
  let observedCard: HTMLElement | null = null
  let stopMove: (() => void) | undefined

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
    const refresh = targetsDirty || !layer?.isConnected || observedCard?.isConnected === false
    if (refresh) {
      const next = getOrCreateLayer()
      if (layer !== next) lastSig = ''
      layer = next
    }
    if (!layer) return
    if (refresh) {
      targetsDirty = false
      const card = readFrostEnabled() ? findComposerCard() : null
      if (observedCard !== card) {
        stopMove?.()
        stopMove = undefined
        observedCard = card
        if (card) stopMove = watchAnchorMove(card, scheduleSync)
      }
    }
    // A settings portal only masks the frost; keep the card and its observer for recovery.
    for (const modal of modals.elements) {
      if (modal.matches(ARIA_MODAL)) {
        if (!layer.hidden) layer.hidden = true
        return
      }
    }
    const card = observedCard
    const r = card?.getBoundingClientRect()
    if (!card || !r || r.width < 120 || r.height <= 0) {
      if (!layer.hidden) layer.hidden = true
      return
    }
    const radius = window.getComputedStyle(card).borderRadius || '16px'
    const now = new Date()
    const season = resolveSeason(now)
    const daypart = resolveDaypart(now)
    const sig = `${Math.round(r.left)}:${Math.round(r.top)}:${Math.round(r.width)}:${Math.round(r.height)}:${radius}:${season}:${daypart}`
    if (sig !== lastSig) {
      lastSig = sig
      layer.style.left = `${r.left.toFixed(1)}px`
      layer.style.top = `${r.top.toFixed(1)}px`
      layer.style.width = `${r.width.toFixed(1)}px`
      layer.style.height = `${r.height.toFixed(1)}px`
      layer.style.borderRadius = radius
      layer.dataset.bloomSeason = season
      layer.dataset.bloomDaypart = daypart
    }
    if (layer.hidden) layer.hidden = false
  }

  const scheduleSync = () => {
    if (rafId || disposed) return
    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      sync()
    })
  }

  const modals = watchModals(scheduleSync)
  const stopDomObserver = subscribeDomMutations((records) => {
    for (const rec of records) {
      const n = rec.target
      const el = n instanceof Element ? n : n?.parentElement
      if (!el?.closest(`#${COMPOSER_FROST_ID}, #dsh-bloom-typing-sparks, #dsh-bloom-ripples, #dsh-bloom-sparkles`)) {
        if (!targetsDirty && changesFrostTargets(rec)) targetsDirty = true
        scheduleSync()
        if (targetsDirty) return
      }
    }
  })
  const onScroll = (event: Event) => {
    if (observedCard && scrollMoves(event, observedCard)) scheduleSync()
  }
  window.addEventListener('resize', scheduleSync, { passive: true })
  window.addEventListener('focus', scheduleSync, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true, capture: true })
  document.addEventListener('transitionend', scheduleSync, { passive: true, capture: true })

  sync()

  const dispose = () => {
    disposed = true
    modals.dispose()
    stopDomObserver()
    stopMove?.()
    stopMove = undefined
    observedCard = null
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    window.removeEventListener('resize', scheduleSync)
    window.removeEventListener('focus', scheduleSync)
    window.removeEventListener('scroll', onScroll, true)
    document.removeEventListener('transitionend', scheduleSync, true)
    for (const cur of Array.from(document.querySelectorAll<HTMLElement>(`#${COMPOSER_FROST_ID}`))) {
      if (ownsLayer && cur.closest('.dsh-bloom-overlay') === null) cur.remove()
      else cur.hidden = true
    }
    if (disposeComposerFrost === dispose) disposeComposerFrost = undefined
  }
  disposeComposerFrost = dispose
  return dispose
}
