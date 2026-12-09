import { describe, expect, it } from 'vitest'

import { arePaginationEntriesEqual, getPaginationItems } from './range'
import type { PaginationEntry } from './range'

function formatEntries(entries: ReadonlyArray<PaginationEntry>): Array<number | string> {
  return entries.map((entry) =>
    entry.type === 'page' ? entry.value : `${entry.position}-ellipsis`,
  )
}

describe('getPaginationItems', () => {
  describe('compact mode (fixedItems: false)', () => {
    it('renders all pages when count is small', () => {
      expect(
        formatEntries(
          getPaginationItems({
            value: 1,
            count: 4,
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
            value: 1,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 4,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 2, 3, 4, 5, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 5,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5, 6, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 10,
            count: 10,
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
            value: 5,
            count: 10,
            siblingCount: 1,
            boundaryCount: 0,
            fixedItems: false,
          }),
        ),
      ).toEqual(['start-ellipsis', 4, 5, 6, 'end-ellipsis'])

      expect(
        formatEntries(
          getPaginationItems({
            value: 6,
            count: 12,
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
      for (let value = 1; value <= 10; value += 1) {
        const result = getPaginationItems({
          value,
          count: 10,
          siblingCount: 1,
          boundaryCount: 1,
          fixedItems: true,
        })
        expect(result).toHaveLength(7)
      }

      expect(
        formatEntries(
          getPaginationItems({
            value: 1,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: true,
          }),
        ),
      ).toEqual([1, 2, 3, 4, 5, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 5,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: true,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5, 6, 'end-ellipsis', 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 10,
            count: 10,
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
      for (let value = 1; value <= 10; value += 1) {
        const result = getPaginationItems({
          value,
          count: 10,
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
            value: 1,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: 'no-ellipsis',
          }),
        ),
      ).toEqual([1, 2, 3, 4, 10])

      expect(
        formatEntries(
          getPaginationItems({
            value: 10,
            count: 10,
            siblingCount: 1,
            boundaryCount: 1,
            fixedItems: 'no-ellipsis',
          }),
        ),
      ).toEqual([1, 7, 8, 9, 10])
    })
  })

  describe('normalization and equality', () => {
    it('normalizes invalid count, value, siblingCount, and boundaryCount', () => {
      expect(
        formatEntries(
          getPaginationItems({
            value: Number.NaN,
            count: 0,
            siblingCount: -2,
            boundaryCount: -1,
            fixedItems: false,
          }),
        ),
      ).toEqual([1])

      expect(
        formatEntries(
          getPaginationItems({
            value: 99,
            count: 5.9,
            siblingCount: 1.8,
            boundaryCount: 1.4,
            fixedItems: false,
          }),
        ),
      ).toEqual([1, 'start-ellipsis', 4, 5])
    })

    it('compares pagination entry arrays structurally', () => {
      const a = getPaginationItems({
        value: 5,
        count: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })
      const b = getPaginationItems({
        value: 5,
        count: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })
      const c = getPaginationItems({
        value: 6,
        count: 10,
        siblingCount: 1,
        boundaryCount: 1,
        fixedItems: true,
      })

      expect(arePaginationEntriesEqual(a, b)).toBe(true)
      expect(arePaginationEntriesEqual(a, c)).toBe(false)
    })
  })
})
