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

describe('calendar date utils', () => {
  it('handles leap years and month lengths', () => {
    expect(isLeapYear(2024)).toBe(true)
    expect(isLeapYear(2026)).toBe(false)
    expect(isLeapYear(2000)).toBe(true)
    expect(isLeapYear(1900)).toBe(false)

    expect(getDaysInMonth(2024, 2)).toBe(29)
    expect(getDaysInMonth(2026, 2)).toBe(28)
    expect(getDaysInMonth(2026, 4)).toBe(30)
    expect(getDaysInMonth(2026, 12)).toBe(31)
  })

  it('creates, parses, and formats CalendarDate cleanly', () => {
    expect(createCalendarDate(2026, 2, 31)).toEqual({ year: 2026, month: 2, day: 28 })
    expect(createCalendarDate(2026, 15, 0)).toEqual({ year: 2026, month: 12, day: 1 })

    expect(parseCalendarDate('2026-12-09')).toEqual({ year: 2026, month: 12, day: 9 })
    expect(parseCalendarDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseCalendarDate('2026-02-29')).toBeNull()
    expect(parseCalendarDate('2026-13-01')).toBeNull()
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

  it('adds days, months, and years with clamping across boundaries', () => {
    expect(addDays({ year: 2026, month: 12, day: 31 }, 1)).toEqual({ year: 2027, month: 1, day: 1 })
    expect(addDays({ year: 2024, month: 3, day: 1 }, -1)).toEqual({ year: 2024, month: 2, day: 29 })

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
    expect(addMonthsToYearMonth({ year: 2026, month: 1 }, -1)).toEqual({ year: 2025, month: 12 })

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
    expect(isSameDay(wed, { year: 2026, month: 12, day: 9 })).toBe(true)
    expect(daysBetween({ year: 2026, month: 12, day: 1 }, wed)).toBe(8)

    expect(
      clampCalendarDate(
        { year: 2026, month: 1, day: 1 },
        { year: 2026, month: 6, day: 1 },
        { year: 2026, month: 12, day: 31 },
      ),
    ).toEqual({ year: 2026, month: 6, day: 1 })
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
})
