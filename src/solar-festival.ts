/**
 * 岁时节令解析（零外部依赖）：
 *   1. 传统农历节日：复用浏览器原生 Intl Chinese Lunar 日历，无需内置农历表；
 *   2. 二十四节气：标准 21 世纪 C 常数天文公式（误差 ≤ 1 天）；
 *   3. 调试覆盖：支持 body[data-bloom-festival-override="<id>"] 实时预览各节日彩蛋。
 */

export type FestivalId =
  | 'new_year'
  | 'chuxi'
  | 'spring_festival'
  | 'lantern'
  | 'qingming'
  | 'dragon_boat'
  | 'qixi'
  | 'mid_autumn'
  | 'double_ninth'

export interface CalendarBadge {
  id: string
  label: string
  kind: 'festival' | 'solar_term'
}

export interface CalendarMoment {
  festival: FestivalId | null
  festivalLabel: string | null
  solarTerm: string | null
  badge: CalendarBadge | null
}

export const FESTIVAL_LABELS: Record<FestivalId, string> = {
  new_year: '元旦',
  chuxi: '除夕',
  spring_festival: '春节',
  lantern: '元宵',
  qingming: '清明',
  dragon_boat: '端午',
  qixi: '七夕',
  mid_autumn: '中秋',
  double_ninth: '重阳',
}

// 24 节气（2000–2099 C 常数，月 1..12）
const SOLAR_TERMS: readonly (readonly [number, string, number])[] = [
  [1, '小寒', 5.4055], [1, '大寒', 20.12],
  [2, '立春', 3.87], [2, '雨水', 18.73],
  [3, '惊蛰', 5.63], [3, '春分', 20.646],
  [4, '清明', 4.81], [4, '谷雨', 20.1],
  [5, '立夏', 5.52], [5, '小满', 21.04],
  [6, '芒种', 5.678], [6, '夏至', 21.37],
  [7, '小暑', 7.108], [7, '大暑', 22.83],
  [8, '立秋', 7.5], [8, '处暑', 23.13],
  [9, '白露', 7.646], [9, '秋分', 23.042],
  [10, '寒露', 8.318], [10, '霜降', 23.438],
  [11, '立冬', 7.438], [11, '小雪', 22.36],
  [12, '大雪', 7.18], [12, '冬至', 21.94],
]

const VALID_FESTIVALS = new Set<string>(Object.keys(FESTIVAL_LABELS))

export function isFestivalId(value: string | undefined): value is FestivalId {
  return value !== undefined && VALID_FESTIVALS.has(value)
}

function solarTermDay(year: number, c: number): number {
  const y = year % 100
  return Math.floor(y * 0.2422 + c) - Math.floor((y - 1) / 4)
}

export function resolveSolarTerm(date: Date = new Date()): string | null {
  const year = date.getFullYear()
  if (year < 2000 || year > 2099) return null
  const month = date.getMonth() + 1
  const day = date.getDate()
  for (const [m, name, c] of SOLAR_TERMS) {
    if (m === month && solarTermDay(year, c) === day) return name
  }
  return null
}

let lunarFmt: Intl.DateTimeFormat | null | undefined

function readLunarMonthDay(date: Date): { month: number; day: number; leap: boolean } | null {
  try {
    if (lunarFmt === undefined) {
      lunarFmt = new Intl.DateTimeFormat('en-US-u-ca-chinese', { month: 'numeric', day: 'numeric' })
    }
    if (!lunarFmt) return null
    const parts = lunarFmt.formatToParts(date)
    const rawMonth = parts.find((p) => p.type === 'month')?.value ?? ''
    const rawDay = parts.find((p) => p.type === 'day')?.value ?? ''
    const leap = /bis|闰/i.test(rawMonth)
    const monthNum = parseInt(rawMonth.replace(/[^\d]/g, ''), 10)
    const dayNum = parseInt(rawDay.replace(/[^\d]/g, ''), 10)
    if (!Number.isFinite(monthNum) || !Number.isFinite(dayNum)) return null
    return { month: monthNum, day: dayNum, leap }
  } catch {
    lunarFmt = null
    return null
  }
}

/** 画哪个节日：用户指定的优先，auto 跟日历走。 */
export function resolveFestival(date: Date = new Date()): FestivalId | null {
  const choice = typeof document !== 'undefined' ? document.body?.dataset.bloomFestivalChoice : undefined
  if (choice === 'off') return null
  return isFestivalId(choice) ? choice : resolveCalendarFestival(date)
}

function resolveCalendarFestival(date: Date): FestivalId | null {
  const override = typeof document !== 'undefined' ? document.body?.dataset.bloomFestivalOverride : undefined
  if (override === 'off') return null
  if (isFestivalId(override)) return override

  const lunar = readLunarMonthDay(date)
  if (lunar && !lunar.leap) {
    // 除夕：明天是正月初一（兼容大月三十与小月廿九）
    const tomorrow = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)
    const nextLunar = readLunarMonthDay(tomorrow)
    if (nextLunar && !nextLunar.leap && nextLunar.month === 1 && nextLunar.day === 1) return 'chuxi'
    if (lunar.month === 1 && lunar.day >= 1 && lunar.day <= 3) return 'spring_festival'
    if (lunar.month === 1 && lunar.day === 15) return 'lantern'
    if (lunar.month === 5 && lunar.day === 5) return 'dragon_boat'
    if (lunar.month === 7 && lunar.day === 7) return 'qixi'
    if (lunar.month === 8 && lunar.day === 15) return 'mid_autumn'
    if (lunar.month === 9 && lunar.day === 9) return 'double_ninth'
  }

  if (date.getMonth() === 0 && date.getDate() === 1) return 'new_year'
  if (resolveSolarTerm(date) === '清明') return 'qingming'
  return null
}

export function resolveCalendarMoment(date: Date = new Date()): CalendarMoment {
  const festival = resolveCalendarFestival(date)
  const solarTerm = resolveSolarTerm(date)
  const festivalLabel = festival ? FESTIVAL_LABELS[festival] : null
  const badge: CalendarBadge | null = festival && festivalLabel
    ? { id: festival, label: festivalLabel, kind: 'festival' }
    : solarTerm
      ? { id: solarTerm, label: solarTerm, kind: 'solar_term' }
      : null
  return { festival, festivalLabel, solarTerm, badge }
}
