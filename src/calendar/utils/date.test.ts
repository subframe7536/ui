import { describe, expect, it } from 'vitest'

import {
  addDays,
  addMonths,
  addMonthsToYearMonth,
  addYears,
  clampCalendarDate,
  compareCalendarDate,
  createCalendarDate,
  daysBetween,
  endOfWeek,
  formatCalendarDate,
  fromDate,
  getDaysInMonth,
  getWeekNumber,
  getWeekday,
  isLeapYear,
  isSameDay,
  parseCalendarDate,
  startOfWeek,
  toDate,
} from './date'
import { getDefaultWeekStartsOn, getWeekdays } from './format'

describe('calendar date utils', () => {
  it('handles leap years and month lengths for all 12 months', () => {
    expect(isLeapYear(2024)).toBe(true)
    expect(isLeapYear(2026)).toBe(false)
    expect(isLeapYear(2000)).toBe(true)
    expect(isLeapYear(1900)).toBe(false)

    const nonLeapLengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    const leapLengths = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

    for (let m = 1; m <= 12; m += 1) {
      expect(getDaysInMonth(2026, m)).toBe(nonLeapLengths[m - 1])
      expect(getDaysInMonth(2024, m)).toBe(leapLengths[m - 1])
    }
  })

  it('creates, parses, and formats CalendarDate cleanly', () => {
    expect(createCalendarDate(2026, 2, 31)).toEqual({ year: 2026, month: 2, day: 28 })
    expect(createCalendarDate(2026, 15, 0)).toEqual({ year: 2026, month: 12, day: 1 })

    expect(parseCalendarDate('2026-12-09')).toEqual({ year: 2026, month: 12, day: 9 })
    expect(parseCalendarDate('  2026-01-05  ')).toEqual({ year: 2026, month: 1, day: 5 })
    expect(parseCalendarDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseCalendarDate('2000-02-29')).toEqual({ year: 2000, month: 2, day: 29 })
    expect(parseCalendarDate('1900-02-29')).toBeNull()
    expect(parseCalendarDate('2026-02-29')).toBeNull()
    expect(parseCalendarDate('2026-00-10')).toBeNull()
    expect(parseCalendarDate('2026-13-01')).toBeNull()
    expect(parseCalendarDate('2026-04-31')).toBeNull()
    expect(parseCalendarDate('2026-01-00')).toBeNull()
    expect(parseCalendarDate('2026-1-1')).toBeNull()
    expect(parseCalendarDate('not-a-date')).toBeNull()

    expect(formatCalendarDate({ year: 2026, month: 3, day: 5 })).toBe('2026-03-05')
  })

  it('converts between Date and CalendarDate', () => {
    const cal = { year: 2026, month: 12, day: 9 }
    const jsDate = toDate(cal)
    expect(jsDate.getFullYear()).toBe(2026)
    expect(jsDate.getMonth()).toBe(11)
    expect(jsDate.getDate()).toBe(9)
    expect(fromDate(jsDate)).toEqual(cal)
  })

  it('adds days across month, leap-day, and year boundaries', () => {
    expect(addDays({ year: 2026, month: 12, day: 31 }, 1)).toEqual({ year: 2027, month: 1, day: 1 })
    expect(addDays({ year: 2026, month: 1, day: 1 }, -1)).toEqual({
      year: 2025,
      month: 12,
      day: 31,
    })
    expect(addDays({ year: 2024, month: 2, day: 29 }, 1)).toEqual({ year: 2024, month: 3, day: 1 })
    expect(addDays({ year: 2024, month: 3, day: 1 }, -1)).toEqual({ year: 2024, month: 2, day: 29 })
    expect(addDays({ year: 2026, month: 2, day: 28 }, 1)).toEqual({ year: 2026, month: 3, day: 1 })
    expect(addDays({ year: 2026, month: 3, day: 1 }, -1)).toEqual({ year: 2026, month: 2, day: 28 })
  })

  it('adds months and years with clamping across boundaries and negative amounts', () => {
    // Jan 31 -> Feb clamps instead of rolling over (Kobalte date-math cases)
    expect(addMonths({ year: 2026, month: 1, day: 31 }, 1)).toEqual({
      year: 2026,
      month: 2,
      day: 28,
    })
    expect(addMonths({ year: 2024, month: 1, day: 31 }, 1)).toEqual({
      year: 2024,
      month: 2,
      day: 29,
    })
    expect(addMonths({ year: 2026, month: 12, day: 31 }, 1)).toEqual({
      year: 2027,
      month: 1,
      day: 31,
    })
    expect(addMonths({ year: 2026, month: 3, day: 31 }, -1)).toEqual({
      year: 2026,
      month: 2,
      day: 28,
    })
    expect(addMonths({ year: 2024, month: 3, day: 31 }, -1)).toEqual({
      year: 2024,
      month: 2,
      day: 29,
    })
    expect(addMonths({ year: 2024, month: 1, day: 15 }, 13)).toEqual({
      year: 2025,
      month: 2,
      day: 15,
    })
    expect(addMonthsToYearMonth({ year: 2026, month: 1 }, -1)).toEqual({ year: 2025, month: 12 })
    expect(addMonthsToYearMonth({ year: 2026, month: 1 }, -13)).toEqual({ year: 2024, month: 12 })

    // addYears across leap boundaries (positive & negative)
    expect(addYears({ year: 2024, month: 2, day: 29 }, 1)).toEqual({
      year: 2025,
      month: 2,
      day: 28,
    })
    expect(addYears({ year: 2024, month: 2, day: 29 }, 4)).toEqual({
      year: 2028,
      month: 2,
      day: 29,
    })
    expect(addYears({ year: 2024, month: 2, day: 29 }, -1)).toEqual({
      year: 2023,
      month: 2,
      day: 28,
    })
    expect(addYears({ year: 2024, month: 2, day: 29 }, -4)).toEqual({
      year: 2020,
      month: 2,
      day: 29,
    })
  })

  it('computes weekdays, week bounds, comparisons, and clamping', () => {
    // 2026-12-09 is a Wednesday (3)
    const wed = { year: 2026, month: 12, day: 9 }
    expect(getWeekday(wed)).toBe(3)
    expect(startOfWeek(wed, 0)).toEqual({ year: 2026, month: 12, day: 6 })
    expect(endOfWeek(wed, 0)).toEqual({ year: 2026, month: 12, day: 12 })
    expect(startOfWeek(wed, 1)).toEqual({ year: 2026, month: 12, day: 7 })
    expect(endOfWeek(wed, 1)).toEqual({ year: 2026, month: 12, day: 13 })

    expect(compareCalendarDate({ year: 2026, month: 1, day: 1 }, wed)).toBe(-1)
    expect(compareCalendarDate(wed, { year: 2026, month: 1, day: 1 })).toBe(1)
    expect(compareCalendarDate(wed, { year: 2026, month: 12, day: 9 })).toBe(0)
    expect(isSameDay(wed, { year: 2026, month: 12, day: 9 })).toBe(true)
    expect(daysBetween({ year: 2026, month: 12, day: 1 }, wed)).toBe(8)

    expect(
      clampCalendarDate(
        { year: 2026, month: 1, day: 1 },
        { year: 2026, month: 6, day: 1 },
        { year: 2026, month: 12, day: 31 },
      ),
    ).toEqual({ year: 2026, month: 6, day: 1 })
    expect(
      clampCalendarDate(
        { year: 2027, month: 1, day: 1 },
        { year: 2026, month: 6, day: 1 },
        { year: 2026, month: 12, day: 31 },
      ),
    ).toEqual({ year: 2026, month: 12, day: 31 })
  })

  it('computes ISO 8601 and Sunday-based week numbers', () => {
    // 2026-01-01 is Thursday -> ISO week 1
    expect(getWeekNumber({ year: 2026, month: 1, day: 1 }, 1)).toBe(1)
    // 2026-12-09 is in ISO week 50
    expect(getWeekNumber({ year: 2026, month: 12, day: 9 }, 1)).toBe(50)
    // 2026-12-31 is Thursday -> ISO week 53
    expect(getWeekNumber({ year: 2026, month: 12, day: 31 }, 1)).toBe(53)
    // Sunday-start week number for 2026-01-01 is week 1
    expect(getWeekNumber({ year: 2026, month: 1, day: 1 }, 0)).toBe(1)
  })

  it('resolves locale week starts and weekday metadata', () => {
    expect(getDefaultWeekStartsOn('en-US')).toBe(0)
    expect(getDefaultWeekStartsOn('fr-FR')).toBe(1)

    const usWeekdays = getWeekdays('en-US', 0)
    expect(usWeekdays.length).toBe(7)
    expect(usWeekdays[0]!.weekday).toBe(0)
    expect(usWeekdays[0]!.isWeekend).toBe(true)
    expect(usWeekdays[1]!.isWeekend).toBe(false)
    expect(usWeekdays[6]!.weekday).toBe(6)
    expect(usWeekdays[6]!.isWeekend).toBe(true)

    const frWeekdays = getWeekdays('fr-FR', 1)
    expect(frWeekdays[0]!.weekday).toBe(1)
    expect(frWeekdays[6]!.weekday).toBe(0)
  })
})
