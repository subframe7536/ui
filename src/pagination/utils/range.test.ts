import { describe, expect, it } from 'vitest'

import { arePaginationEntriesEqual, getPaginationItems, getTotalPages } from './range'
import type { PaginationEntry } from './range'

function formatEntries(entries: ReadonlyArray<PaginationEntry>): Array<number | string> {
  return entries.map((entry) => (entry.type === 'page' ? entry.page : `${entry.position}-ellipsis`))
}

describe('getTotalPages', () => {
  it('computes total pages from total items and pageSize', () => {
    expect(getTotalPages(100, 10)).toBe(10)
    expect(getTotalPages(101, 10)).toBe(11)
    expect(getTotalPages(0, 10)).toBe(1)
    expect(getTotalPages(-5, 10)).toBe(1)
    expect(getTotalPages(25, 0)).toBe(25)
  })
})

describe('getPaginationItems', () => {
  describe('compact mode (fixedItems: false)', () => {
    it('renders all pages when totalPages is small', () => {
      expect(
        formatEntries(
          getPaginationItems({
            page: 1,
            totalPages: 4,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 3, 4])
    })

    it('renders compact siblings and ellipses across pages', () => {
      expect(
        formatEntries(
          getPaginationItems({
            page: 1,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 4,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 3, 4, 5, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 5,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5, 6, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 10,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 9, 10])
    })

    it('supports boundaryCount = 0 and boundaryCount = 2', () => {
      expect(
        formatEntries(
          getPaginationItems({
            page: 5,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 0,
            fixedItems: false,
          }),
        ),
      ).toEqual(['start-ellipsis', 4, 5, 6, 'end-ellipsis'])

      expect(
        formatEntries(
          getPaginationItems({
            page: 6,
            totalPages: 12,
            siblingCount: 1,
            boundaryCount: 2,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 'start-ellipsis', 5, 6, 7, 'end-ellipsis', 11, 12])
    })
  })

  describe('fixedItems: true', () => {
    it('maintains constant length across all pages', () => {
      for (let page = 1; page <= 10; page += 1) {
        const result = getPaginationItems({
          page,
          totalPages: 10,
          siblingCount: 1,
          boundaryCount: 1,
          fixedItems: true,
        })
        expect(result).toHaveLength(7)
      }

      expect(
        formatEntries(
          getPaginationItems({
            page: 1,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: true,
          }),
        ),
      ).toEqual([1, 2, 3, 4, 5, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 5,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: true,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5, 6, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 10,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: true,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 6, 7, 8, 9, 10])
    })
  })

  describe('fixedItems: "no-ellipsis"', () => {
    it('keeps a constant page count without emitting ellipses', () => {
      for (let page = 1; page <= 10; page += 1) {
        const result = getPaginationItems({
          page,
          totalPages: 10,
          siblingCount: 1,
          boundaryCount: 1,
          fixedItems: 'no-ellipsis',
        })
        expect(result).toHaveLength(5)
        expect(result.every((entry) => entry.type === 'page')).toBe(true)
      }

      expect(
        formatEntries(
          getPaginationItems({
            page: 1,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: 'no-ellipsis',
          }),
        ),
      ).toEqual([1, 2, 3, 4, 10])

      expect(
        formatEntries(
          getPaginationItems({
            page: 10,
            totalPages: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: 'no-ellipsis',
          }),
        ),
      ).toEqual([1, 7, 8, 9, 10])
    })
  })

  describe('normalization and equality', () => {
    it('normalizes invalid totalPages, page, siblingCount, and boundaryCount', () => {
      expect(
        formatEntries(
          getPaginationItems({
            page: Number.NaN,
            totalPages: 0,
            siblingCount: -2,
            boundaryCount: -1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1])

      expect(
        formatEntries(
          getPaginationItems({
            page: 99,
            totalPages: 5.9,
            siblingCount: 1.8,
            boundaryCount: 1.4,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5])
    })

    it('compares pagination entry arrays structurally', () => {
      const a = getPaginationItems({
        page: 5,
        totalPages: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })
      const b = getPaginationItems({
        page: 5,
        totalPages: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })
      const c = getPaginationItems({
        page: 6,
        totalPages: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })

      expect(arePaginationEntriesEqual(a, b)).toBe(true)
      expect(arePaginationEntriesEqual(a, c)).toBe(false)
    })
  })
})
