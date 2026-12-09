import {
  addDays,
  addMonthsToYearMonth,
  compareCalendarDate,
  getDaysInMonth,
  getWeekNumber,
  isSameDay,
  startOfWeek,
} from './date'
import { formatMonthName, formatYearLabel } from './format'
import type {
  CalendarDate,
  CalendarDateRange,
  CalendarMonthCellData,
  CalendarMonthGrid,
  CalendarWeek,
  CalendarWeekday,
  CalendarYearCellData,
  CalendarYearMonth,
} from './types'

/**
 * Builds the weekly matrix for a single calendar month.
 */
export function buildMonthGrid(
  year: number,
  month: number,
  weekStartsOn: CalendarWeekday,
  fixedWeeks: boolean,
): CalendarMonthGrid {
  const firstOfMonth: CalendarDate = { year, month, day: 1 }
  const lastOfMonth: CalendarDate = { year, month, day: getDaysInMonth(year, month) }
  const gridStart = startOfWeek(firstOfMonth, weekStartsOn)

  const weeks: Array<CalendarWeek> = []
  let cursor = gridStart

  while (true) {
    const days: Array<CalendarDate> = []
    for (let i = 0; i < 7; i += 1) {
      days.push(addDays(cursor, i))
    }
    // Use the first in-month day (or row start) so week numbers stay anchored to this row.
    const anchorDay = days[0]!
    weeks.push({
      weekNumber: getWeekNumber(anchorDay, weekStartsOn),
      days,
    })

    cursor = addDays(cursor, 7)
    if (fixedWeeks) {
      if (weeks.length >= 6) {
        break
      }
    } else if (compareCalendarDate(cursor, lastOfMonth) > 0) {
      break
    }
  }

  return { year, month, weeks }
}

/**
 * Builds `numberOfMonths` consecutive month grids starting from `visibleMonth`.
 */
export function buildVisibleMonths(
  visibleMonth: CalendarYearMonth,
  numberOfMonths: number,
  weekStartsOn: CalendarWeekday,
  fixedWeeks: boolean,
): Array<CalendarMonthGrid> {
  const count = Math.max(1, Math.trunc(numberOfMonths))
  const months: Array<CalendarMonthGrid> = []
  for (let i = 0; i < count; i += 1) {
    const ym = addMonthsToYearMonth(visibleMonth, i)
    months.push(buildMonthGrid(ym.year, ym.month, weekStartsOn, fixedWeeks))
  }
  return months
}

/**
 * Builds localized month cells for `year`, chunked into rows of `columns`.
 */
export function buildMonthRows(
  year: number,
  locale: string,
  columns: number,
): Array<Array<CalendarMonthCellData>> {
  const safeCols = Math.max(1, Math.trunc(columns))
  const rows: Array<Array<CalendarMonthCellData>> = []
  let currentRow: Array<CalendarMonthCellData> = []

  for (let month = 1; month <= 12; month += 1) {
    currentRow.push({
      year,
      month,
      date: { year, month, day: 1 },
      label: formatMonthName(year, month, locale, 'long'),
      shortLabel: formatMonthName(year, month, locale, 'short'),
    })
    if (currentRow.length === safeCols) {
      rows.push(currentRow)
      currentRow = []
    }
  }
  if (currentRow.length > 0) {
    rows.push(currentRow)
  }
  return rows
}

/**
 * Computes the aligned page start year for the year picker grid.
 */
export function getYearPageStart(year: number, yearPageSize: number): number {
  const size = Math.max(1, Math.trunc(yearPageSize))
  return Math.floor(year / size) * size
}

/**
 * Builds localized year cells for the page containing `anchorYear`, chunked into rows of `columns`.
 */
export function buildYearRows(
  anchorYear: number,
  yearPageSize: number,
  locale: string,
  columns: number,
): Array<Array<CalendarYearCellData>> {
  const size = Math.max(1, Math.trunc(yearPageSize))
  const safeCols = Math.max(1, Math.trunc(columns))
  const startYear = getYearPageStart(anchorYear, size)
  const rows: Array<Array<CalendarYearCellData>> = []
  let currentRow: Array<CalendarYearCellData> = []

  for (let i = 0; i < size; i += 1) {
    const year = startYear + i
    currentRow.push({
      year,
      date: { year, month: 1, day: 1 },
      label: formatYearLabel(year, locale),
    })
    if (currentRow.length === safeCols) {
      rows.push(currentRow)
      currentRow = []
    }
  }
  if (currentRow.length > 0) {
    rows.push(currentRow)
  }
  return rows
}

/**
 * Orders two dates into an ascending `[start, end]` pair.
 */
export function normalizeRange(
  a: CalendarDate,
  b: CalendarDate,
): { readonly start: CalendarDate; readonly end: CalendarDate } {
  return compareCalendarDate(a, b) <= 0 ? { start: a, end: b } : { start: b, end: a }
}

/**
 * Structural equality for `CalendarDateRange | null`.
 */
export function isRangeEqual(
  a: CalendarDateRange | null | undefined,
  b: CalendarDateRange | null | undefined,
): boolean {
  if (a === b) {
    return true
  }
  if (!a || !b) {
    return false
  }
  return (
    isSameDay(a.start, b.start) && ((a.end === null && b.end === null) || isSameDay(a.end, b.end))
  )
}

/**
 * Structural equality for `ReadonlyArray<CalendarDate>`.
 */
export function isDateArrayEqual(
  a: ReadonlyArray<CalendarDate>,
  b: ReadonlyArray<CalendarDate>,
): boolean {
  if (a === b) {
    return true
  }
  if (a.length !== b.length) {
    return false
  }
  for (let i = 0; i < a.length; i += 1) {
    if (!isSameDay(a[i], b[i])) {
      return false
    }
  }
  return true
}

/**
 * Structural equality for any calendar selection value across all modes.
 */
export function isCalendarValueEqual(prev: unknown, next: unknown): boolean {
  if (prev === next) {
    return true
  }
  if (Array.isArray(prev) && Array.isArray(next)) {
    return isDateArrayEqual(
      prev as ReadonlyArray<CalendarDate>,
      next as ReadonlyArray<CalendarDate>,
    )
  }
  if (
    prev &&
    next &&
    typeof prev === 'object' &&
    typeof next === 'object' &&
    'start' in prev &&
    'start' in next
  ) {
    return isRangeEqual(prev as CalendarDateRange, next as CalendarDateRange)
  }
  if (
    prev &&
    next &&
    typeof prev === 'object' &&
    typeof next === 'object' &&
    'day' in prev &&
    'day' in next
  ) {
    return isSameDay(prev as CalendarDate, next as CalendarDate)
  }
  return false
}
