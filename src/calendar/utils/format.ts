import type { CalendarDate, CalendarWeekday, CalendarWeekdayInfo, CalendarYearMonth } from './types'

const formatterCache = new Map<string, Intl.DateTimeFormat>()

function getFormatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}|${JSON.stringify(options)}`
  let formatter = formatterCache.get(key)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' })
    formatterCache.set(key, formatter)
  }
  return formatter
}

function toUtcNoon(year: number, month: number, day: number): Date {
  const d = new Date(0)
  d.setUTCFullYear(year, month - 1, day)
  d.setUTCHours(12, 0, 0, 0)
  return d
}

/**
 * Formats a month and year heading (e.g. `"December 2026"`).
 */
export function formatMonthYear(ym: CalendarYearMonth, locale: string): string {
  return getFormatter(locale, { month: 'long', year: 'numeric' }).format(
    toUtcNoon(ym.year, ym.month, 1),
  )
}

/**
 * Formats a full accessible date label (e.g. `"Wednesday, December 9, 2026"`).
 */
export function formatDateLabel(date: CalendarDate, locale: string): string {
  return getFormatter(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(toUtcNoon(date.year, date.month, date.day))
}

/**
 * Formats a localized month name in `'long'` or `'short'` form.
 */
export function formatMonthName(
  year: number,
  month: number,
  locale: string,
  style: 'long' | 'short' = 'long',
): string {
  return getFormatter(locale, { month: style }).format(toUtcNoon(year, month, 1))
}

/**
 * Formats a localized year label.
 */
export function formatYearLabel(year: number, locale: string): string {
  return getFormatter(locale, { year: 'numeric' }).format(toUtcNoon(year, 1, 1))
}

interface LocaleWeekInfo {
  firstDay?: number
  weekend?: Array<number>
}

type IntlLocaleWithWeekInfo = Intl.Locale & {
  getWeekInfo?: () => LocaleWeekInfo
  weekInfo?: LocaleWeekInfo
}

function readLocaleWeekInfo(locale: string): LocaleWeekInfo | null {
  try {
    const loc = new Intl.Locale(locale) as IntlLocaleWithWeekInfo
    if (typeof loc.getWeekInfo === 'function') {
      return loc.getWeekInfo()
    }
    if (loc.weekInfo) {
      return loc.weekInfo
    }
  } catch {
    // Invalid locale tag or unsupported runtime; fall back to defaults.
  }
  return null
}

/**
 * Resolves the default first day of the week (`0` = Sunday .. `6` = Saturday) for `locale`.
 */
export function getDefaultWeekStartsOn(locale: string): CalendarWeekday {
  const info = readLocaleWeekInfo(locale)
  if (info?.firstDay !== undefined) {
    // Intl.Locale uses 1 = Monday .. 7 = Sunday; convert to 0 = Sunday .. 6 = Saturday.
    return (info.firstDay % 7) as CalendarWeekday
  }
  return 0
}

/**
 * Resolves the weekend days (`0` = Sunday .. `6` = Saturday) for `locale`.
 */
export function getWeekendDays(locale: string): ReadonlySet<CalendarWeekday> {
  const info = readLocaleWeekInfo(locale)
  if (info?.weekend && info.weekend.length > 0) {
    return new Set(info.weekend.map((d) => (d % 7) as CalendarWeekday))
  }
  return new Set<CalendarWeekday>([0, 6])
}

/**
 * Returns localized weekday header metadata ordered starting from `weekStartsOn`.
 */
export function getWeekdays(
  locale: string,
  weekStartsOn: CalendarWeekday,
): Array<CalendarWeekdayInfo> {
  const shortFmt = getFormatter(locale, { weekday: 'short' })
  const narrowFmt = getFormatter(locale, { weekday: 'narrow' })
  const longFmt = getFormatter(locale, { weekday: 'long' })
  const weekendDays = getWeekendDays(locale)

  // 2024-01-07 is a Sunday (weekday 0).
  const result: Array<CalendarWeekdayInfo> = []
  for (let offset = 0; offset < 7; offset += 1) {
    const weekday = ((weekStartsOn + offset) % 7) as CalendarWeekday
    const sample = toUtcNoon(2024, 1, 7 + weekday)
    result.push({
      weekday,
      short: shortFmt.format(sample),
      narrow: narrowFmt.format(sample),
      long: longFmt.format(sample),
      isWeekend: weekendDays.has(weekday),
    })
  }
  return result
}
