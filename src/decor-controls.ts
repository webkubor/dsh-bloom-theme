/** 快捷面板与设置页共用的装饰开关：时辰钟，以及「为什么没生效」的说明。 */
import { ambienceChoiceButtons, readAmbience, syncAmbienceChoiceButtons, writeAmbience, type Scheme } from './ambience.js'
import { isMotionAllowed } from './dom.js'
import { isGlassOff } from './glass.js'
import { tr } from './lang.js'
import { SHICHEN_CLOCK_ID, STORAGE_CLOCK_KEY, STORAGE_FESTIVAL_KEY } from './meta.js'
import { applySeasonChoice, resolveShichen, seasonChoiceButtons, syncSeasonChoiceButtons, type SeasonChoice } from './season.js'
import { FESTIVAL_LABELS, isFestivalId, type FestivalId } from './solar-festival.js'

/** auto 跟日历，指定节日则一直显示，off 不显示。 */
export type FestivalChoice = 'auto' | FestivalId | 'off'

function readFestivalChoice(): FestivalChoice {
  const live = document.body?.dataset.bloomFestivalChoice
  return live === 'off' || isFestivalId(live) ? live : 'auto'
}

export function applyFestivalChoice(choice: FestivalChoice): void {
  if (choice === 'auto') delete document.body.dataset.bloomFestivalChoice
  else document.body.dataset.bloomFestivalChoice = choice
  try {
    if (choice === 'auto') window.localStorage.removeItem(STORAGE_FESTIVAL_KEY)
    else window.localStorage.setItem(STORAGE_FESTIVAL_KEY, choice)
  } catch { /* 隐私模式下本次会话仍生效 */ }
}

export function festivalSelectHTML(): string {
  const current = readFestivalChoice()
  const option = (value: FestivalChoice, label: string) => `<option value="${value}"${value === current ? ' selected' : ''}>${label}</option>`
  const festivals = (Object.keys(FESTIVAL_LABELS) as FestivalId[]).map((id) => option(id, tr(FESTIVAL_LABELS[id]))).join('')
  return `<select class="dsh-bloom-festival-select" data-festival-choice aria-label="${tr('节日效果')}">${option('auto', tr('自动（当天显示）'))}${festivals}${option('off', tr('关'))}</select>`
}

export function readClockEnabled(): boolean {
  return document.body?.dataset.bloomClock !== 'off'
}

export function applyClockEnabled(enabled: boolean): void {
  if (enabled) delete document.body.dataset.bloomClock
  else document.body.dataset.bloomClock = 'off'
  try {
    if (enabled) window.localStorage.removeItem(STORAGE_CLOCK_KEY)
    else window.localStorage.setItem(STORAGE_CLOCK_KEY, 'off')
  } catch { /* 隐私模式下本次会话仍生效 */ }
}

export function initDecorChoices(): void {
  let clock: string | null = null
  let festival: string | undefined
  try {
    clock = window.localStorage.getItem(STORAGE_CLOCK_KEY)
    festival = window.localStorage.getItem(STORAGE_FESTIVAL_KEY) ?? undefined
  } catch { /* private mode */ }
  applyClockEnabled(clock !== 'off')
  applyFestivalChoice(festival === 'off' || isFestivalId(festival) ? festival : 'auto')
}

/** 开着却看不到时说明原因，否则写当前时辰。 */
export function clockNote(): string {
  const crowded = document.getElementById(SHICHEN_CLOCK_ID)?.dataset.crowded === 'true'
  return readClockEnabled() && crowded ? tr('右侧放不下，已暂时收起；拉宽窗口或收起侧栏就会出现') : resolveShichen().title
}

export function decorNote(): string {
  if (isGlassOff()) return tr('已关闭玻璃，背景、四季微景和节日效果一起停用')
  const dark = document.body.hasAttribute('data-ds-dark-theme')
  return dark && readAmbience('dark') === 'fireworks' && !isMotionAllowed() ? tr('动效已停用，烟花不会燃放') : ''
}

export function clockChoiceButtons(className: string, labelClass: string): string {
  const enabled = readClockEnabled()
  return ([[true, 'on', tr('显示')], [false, 'off', tr('隐藏')]] as const).map(([value, id, label]) =>
    `<button type="button" class="${className}" data-clock="${id}" role="radio" aria-checked="${value === enabled}" data-active="${value === enabled}" title="${label}"><span class="${labelClass}">${label}</span></button>`).join('')
}

const noteHTML = (kind: string, text: string) => `<p class="dsh-bloom-note" data-note="${kind}"${text ? '' : ' hidden'}>${text}</p>`
export const clockNoteHTML = () => noteHTML('clock', clockNote())
export const decorNoteHTML = () => noteHTML('decor', decorNote())

export function decorPanelHTML(): string {
  const btn = ['dsh-bloom-appearance__btn', 'dsh-bloom-season-choice__label'] as const
  const ambience = (scheme: Scheme) =>
    `<div class="dsh-bloom-ambience-choice" data-scheme="${scheme}" role="radiogroup" aria-label="${tr('背景')}"><div class="dsh-bloom-appearance__seg">${ambienceChoiceButtons(scheme, ...btn)}</div></div>`
  return `<div class="dsh-bloom-section dsh-bloom-season-choice">${tr('四季微景')}</div>
    <div class="dsh-bloom-season-choice dsh-bloom-season-choice__row" role="radiogroup" aria-label="${tr('四季微景')}">
      <div class="dsh-bloom-appearance__seg">${seasonChoiceButtons(...btn)}</div>
    </div>
    <div class="dsh-bloom-section dsh-bloom-festival-choice">${tr('节日效果')}</div>
    <div class="dsh-bloom-festival-choice dsh-bloom-festival-choice__row">${festivalSelectHTML()}</div>
    <div class="dsh-bloom-section">${tr('背景')}</div>
    ${ambience('dark')}${ambience('light')}
    ${decorNoteHTML()}
    <div class="dsh-bloom-section">${tr('时辰钟')}</div>
    <div class="dsh-bloom-clock-choice" role="radiogroup" aria-label="${tr('时辰钟')}"><div class="dsh-bloom-appearance__seg">${clockChoiceButtons(...btn)}</div></div>
    ${clockNoteHTML()}`
}

/** 同一批选项在面板和设置页都能改，打开、点击和时钟收放时都按当前状态重画。 */
export function syncDecorControls(root: ParentNode): void {
  syncSeasonChoiceButtons(root)
  syncAmbienceChoiceButtons(root)
  const enabled = readClockEnabled()
  root.querySelectorAll<HTMLElement>('[data-clock]').forEach((button) => {
    const on = (button.dataset.clock === 'on') === enabled
    button.dataset.active = String(on)
    button.setAttribute('aria-checked', String(on))
  })
  root.querySelectorAll<HTMLSelectElement>('[data-festival-choice]').forEach((select) => { select.value = readFestivalChoice() })
  for (const [kind, text] of [['clock', clockNote()], ['decor', decorNote()]]) {
    root.querySelectorAll<HTMLElement>(`[data-note="${kind}"]`).forEach((note) => {
      note.textContent = text
      note.hidden = !text
    })
  }
}

/** 点中装饰开关就应用并返回 true。 */
export function handleDecorClick(target: HTMLElement): boolean {
  const button = target.closest<HTMLElement>('[data-frost], [data-clock], [data-ambience-scheme][data-ambience]')
  if (!button) return false
  const { frost, clock, ambienceScheme, ambience } = button.dataset
  if (frost) applySeasonChoice(frost as SeasonChoice)
  else if (clock) applyClockEnabled(clock === 'on')
  else writeAmbience(ambienceScheme as Scheme, ambience!)
  return true
}

/** 换了节日就应用并返回 true。 */
export function handleDecorChange(target: HTMLElement): boolean {
  const select = target.closest<HTMLSelectElement>('[data-festival-choice]')
  if (select) applyFestivalChoice(select.value as FestivalChoice)
  return Boolean(select)
}
