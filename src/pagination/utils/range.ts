export interface PaginationPageEntry {
  readonly type: 'page'
  readonly page: number
}

export interface PaginationEllipsisEntry {
  readonly type: 'ellipsis'
  readonly position: 'start' | 'end'
}

export type PaginationEntry = PaginationPageEntry | PaginationEllipsisEntry

export type PaginationFixedItems = boolean | 'no-ellipsis'

export const MAX_SIBLING_COUNT = 100
export const MAX_BOUNDARY_COUNT = 100
export const DEFAULT_PAGE_SIZE = 10

export const START_ELLIPSIS: PaginationEllipsisEntry = Object.freeze({
  type: 'ellipsis',
  position: 'start',
})

export const END_ELLIPSIS: PaginationEllipsisEntry = Object.freeze({
  type: 'ellipsis',
  position: 'end',
})

export function normalizeInteger(
  value: number | undefined,
  fallback: number,
  min: number,
  max: number,
): number {
  if (value === undefined || !Number.isFinite(value)) {
    return fallback
  }

  return Math.min(Math.max(Math.trunc(value), min), max)
}

export function getTotalPages(total: number, pageSize: number): number {
  const safeTotal = normalizeInteger(total, 0, 0, Number.MAX_SAFE_INTEGER)
  const safePageSize = normalizeInteger(pageSize, DEFAULT_PAGE_SIZE, 1, Number.MAX_SAFE_INTEGER)
  return Math.max(1, Math.ceil(safeTotal / safePageSize))
}

export function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(page, 1), Math.max(totalPages, 1))
}

function createPageRange(start: number, end: number): Array<PaginationPageEntry> {
  if (end < start) {
    return []
  }

  const items: Array<PaginationPageEntry> = []
  for (let page = start; page <= end; page += 1) {
    items.push({ type: 'page', page })
  }
  return items
}

export interface PaginationRangeOptions {
  page: number
  totalPages: number
  siblingCount: number
  boundaryCount: number
  fixedItems: PaginationFixedItems
}

/**
 * Computes the ordered sequence of page and ellipsis entries for pagination.
 */
export function getPaginationItems(options: PaginationRangeOptions): Array<PaginationEntry> {
  const safeCount = normalizeInteger(options.totalPages, 1, 1, Number.MAX_SAFE_INTEGER)
  const safePage = clampPage(
    normalizeInteger(options.page, 1, 1, Number.MAX_SAFE_INTEGER),
    safeCount,
  )
  const safeSiblingCount = normalizeInteger(options.siblingCount, 1, 0, MAX_SIBLING_COUNT)
  const safeBoundaryCount = normalizeInteger(options.boundaryCount, 1, 0, MAX_BOUNDARY_COUNT)
  const { fixedItems } = options

  if (fixedItems === 'no-ellipsis') {
    const windowSize = safeSiblingCount * 2 + 1
    const totalVisible = safeBoundaryCount * 2 + windowSize
    if (safeCount <= totalVisible) {
      return createPageRange(1, safeCount)
    }

    const startPages = createPageRange(1, safeBoundaryCount)
    const endPages = createPageRange(safeCount - safeBoundaryCount + 1, safeCount)
    const minStart = safeBoundaryCount + 1
    const maxStart = safeCount - safeBoundaryCount - windowSize + 1
    const windowStart = Math.min(Math.max(safePage - safeSiblingCount, minStart), maxStart)
    const middlePages = createPageRange(windowStart, windowStart + windowSize - 1)

    return [...startPages, ...middlePages, ...endPages]
  }

  if (fixedItems === true) {
    const totalVisible = safeBoundaryCount * 2 + safeSiblingCount * 2 + 3
    if (safeCount <= totalVisible) {
      return createPageRange(1, safeCount)
    }

    const startPages = createPageRange(1, safeBoundaryCount)
    const endPages = createPageRange(safeCount - safeBoundaryCount + 1, safeCount)

    const siblingsStart = Math.max(
      Math.min(
        safePage - safeSiblingCount,
        safeCount - safeBoundaryCount - safeSiblingCount * 2 - 1,
      ),
      safeBoundaryCount + 2,
    )
    const siblingsEnd = Math.min(
      Math.max(safePage + safeSiblingCount, safeBoundaryCount + safeSiblingCount * 2 + 2),
      safeCount - safeBoundaryCount - 1,
    )

    const items: Array<PaginationEntry> = [...startPages]

    if (siblingsStart > safeBoundaryCount + 2) {
      items.push(START_ELLIPSIS)
    } else if (safeBoundaryCount + 1 < safeCount - safeBoundaryCount) {
      items.push({ type: 'page', page: safeBoundaryCount + 1 })
    }

    items.push(...createPageRange(siblingsStart, siblingsEnd))

    if (siblingsEnd < safeCount - safeBoundaryCount - 1) {
      items.push(END_ELLIPSIS)
    } else if (safeCount - safeBoundaryCount > safeBoundaryCount) {
      items.push({ type: 'page', page: safeCount - safeBoundaryCount })
    }

    items.push(...endPages)
    return items
  }

  // Compact mode (`fixedItems === false`): only expand siblings around the current page
  // and omit ellipses whenever a single page can be displayed instead.
  const startEnd = Math.min(safeBoundaryCount, safeCount)
  const endStart = Math.max(safeCount - safeBoundaryCount + 1, startEnd + 1)

  if (endStart <= startEnd + 1) {
    return createPageRange(1, safeCount)
  }

  const startPages = createPageRange(1, startEnd)
  const endPages = createPageRange(endStart, safeCount)

  const siblingsStart = Math.max(safePage - safeSiblingCount, startEnd + 1)
  const siblingsEnd = Math.min(safePage + safeSiblingCount, endStart - 1)

  const items: Array<PaginationEntry> = [...startPages]

  if (siblingsStart > startEnd + 2) {
    items.push(START_ELLIPSIS)
  } else if (siblingsStart === startEnd + 2) {
    items.push({ type: 'page', page: startEnd + 1 })
  }

  items.push(...createPageRange(siblingsStart, siblingsEnd))

  if (siblingsEnd < endStart - 2) {
    items.push(END_ELLIPSIS)
  } else if (siblingsEnd === endStart - 2) {
    items.push({ type: 'page', page: endStart - 1 })
  }

  items.push(...endPages)
  return items
}

export function arePaginationEntriesEqual(
  previous: ReadonlyArray<PaginationEntry>,
  next: ReadonlyArray<PaginationEntry>,
): boolean {
  if (previous.length !== next.length) {
    return false
  }

  return previous.every((entry, index) => {
    const candidate = next[index]
    if (!candidate || entry.type !== candidate.type) {
      return false
    }
    if (entry.type === 'page' && candidate.type === 'page') {
      return entry.page === candidate.page
    }
    if (entry.type === 'ellipsis' && candidate.type === 'ellipsis') {
      return entry.position === candidate.position
    }
    return false
  })
}
