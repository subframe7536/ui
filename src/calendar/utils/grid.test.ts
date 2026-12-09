import { describe, expect, it } from 'vitest'

import {
  buildMonthGrid,
  buildMonthRows,
  buildVisibleMonths,
  buildYearRows,
  getYearPageStart,
  isCalendarValueEqual,
  normalizeRange,
} from './grid'

describe('calendar grid utils', () => {
  it('builds a month grid with leading/trailing outside days and week numbers', () => {
    const grid = buildMonthGrid(2026, 12, 0, false)
    expect(grid.year).toBe(2026)
    expect(grid.month).toBe(12)
    expect(grid.weeks.length).toBe(5)
    expect(grid.weeks[0]!.days[0]).toEqual({ year: 2026, month: 11, day: 29 })
    expect(grid.weeks[4]!.days[6]).toEqual({ year: 2027, month: 1, day: 2 })
  })

  it('computes exact week row counts across 4-week, 5-week, and 6-week months', () => {
    // Feb 2026 (non-leap, starts Sunday) -> 4 weeks (Sunday-first)
    expect(buildMonthGrid(2026, 2, 0, false).weeks.length).toBe(4)
    // Feb 2024 (leap, starts Thursday) -> 5 weeks (Sunday-first)
    expect(buildMonthGrid(2024, 2, 0, false).weeks.length).toBe(5)
    // Aug 2026 (31 days, starts Saturday) -> 6 weeks (Sunday-first)
    expect(buildMonthGrid(2026, 8, 0, false).weeks.length).toBe(6)
    // Aug 2026 (Monday-first) -> 6 weeks as well (Aug 1 is Sat, Aug 31 is Mon)
    expect(buildMonthGrid(2026, 8, 1, false).weeks.length).toBe(6)
  })

  it('always builds 6 rows when fixedWeeks is enabled', () => {
    const feb2026 = buildMonthGrid(2026, 2, 0, false)
    expect(feb2026.weeks.length).toBe(4)

    const feb2026Fixed = buildMonthGrid(2026, 2, 0, true)
    expect(feb2026Fixed.weeks.length).toBe(6)
    expect(feb2026Fixed.weeks.every((w) => w.days.length === 7)).toBe(true)
  })

  it('builds consecutive multi-month grids across year boundaries', () => {
    const months = buildVisibleMonths({ year: 2026, month: 12 }, 3, 1, false)
    expect(months.map((m) => [m.year, m.month])).toEqual([
      [2026, 12],
      [2027, 1],
      [2027, 2],
    ])
  })

  it('builds month rows and year rows with configurable columns and page size', () => {
    const monthRows = buildMonthRows(2026, 'en-US', 3)
    expect(monthRows.length).toBe(4)
    expect(monthRows[0]!.map((m) => m.month)).toEqual([1, 2, 3])
    expect(monthRows[3]!.map((m) => m.month)).toEqual([10, 11, 12])

    const monthRows4 = buildMonthRows(2026, 'en-US', 4)
    expect(monthRows4.length).toBe(3)
    expect(monthRows4[0]!.length).toBe(4)

    expect(getYearPageStart(2026, 12)).toBe(2016)
    const yearRows = buildYearRows(2026, 12, 'en-US', 3)
    expect(yearRows.length).toBe(4)
    expect(yearRows[0]![0]!.year).toBe(2016)
    expect(yearRows[3]![2]!.year).toBe(2027)

    const yearRows20 = buildYearRows(2026, 20, 'en-US', 4)
    expect(yearRows20.length).toBe(5)
    expect(yearRows20[0]![0]!.year).toBe(2020)
    expect(yearRows20[4]![3]!.year).toBe(2039)
  })

  it('normalizes ranges and compares values structurally', () => {
    expect(
      normalizeRange({ year: 2026, month: 12, day: 15 }, { year: 2026, month: 12, day: 10 }),
    ).toEqual({
      start: { year: 2026, month: 12, day: 10 },
      end: { year: 2026, month: 12, day: 15 },
    })

    expect(
      isCalendarValueEqual({ year: 2026, month: 12, day: 9 }, { year: 2026, month: 12, day: 9 }),
    ).toBe(true)
    expect(
      isCalendarValueEqual(
        { start: { year: 2026, month: 12, day: 5 }, end: { year: 2026, month: 12, day: 10 } },
        { start: { year: 2026, month: 12, day: 5 }, end: { year: 2026, month: 12, day: 10 } },
      ),
    ).toBe(true)
    expect(
      isCalendarValueEqual(
        { start: { year: 2026, month: 12, day: 5 }, end: null },
        { start: { year: 2026, month: 12, day: 5 }, end: null },
      ),
    ).toBe(true)
    expect(
      isCalendarValueEqual(
        [{ year: 2026, month: 12, day: 1 }],
        [{ year: 2026, month: 12, day: 2 }],
      ),
    ).toBe(false)
  })
})
