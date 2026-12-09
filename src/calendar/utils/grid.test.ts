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

  it('always builds 6 rows when fixedWeeks is enabled', () => {
    const feb2026 = buildMonthGrid(2026, 2, 0, false)
    expect(feb2026.weeks.length).toBe(4)

    const feb2026Fixed = buildMonthGrid(2026, 2, 0, true)
    expect(feb2026Fixed.weeks.length).toBe(6)
    expect(feb2026Fixed.weeks.every((w) => w.days.length === 7)).toBe(true)
  })

  it('builds consecutive multi-month grids across year boundaries', () => {
    const months = buildVisibleMonths({ year: 2026, month: 12 }, 2, 1, false)
    expect(months.map((m) => [m.year, m.month])).toEqual([
      [2026, 12],
      [2027, 1],
    ])
  })

  it('builds month rows and year rows with configurable columns and page size', () => {
    const monthRows = buildMonthRows(2026, 'en-US', 3)
    expect(monthRows.length).toBe(4)
    expect(monthRows[0]!.map((m) => m.month)).toEqual([1, 2, 3])
    expect(monthRows[3]!.map((m) => m.month)).toEqual([10, 11, 12])

    expect(getYearPageStart(2026, 12)).toBe(2016)
    const yearRows = buildYearRows(2026, 12, 'en-US', 3)
    expect(yearRows.length).toBe(4)
    expect(yearRows[0]![0]!.year).toBe(2016)
    expect(yearRows[3]![2]!.year).toBe(2027)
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
        [{ year: 2026, month: 12, day: 1 }],
        [{ year: 2026, month: 12, day: 2 }],
      ),
    ).toBe(false)
  })
})
