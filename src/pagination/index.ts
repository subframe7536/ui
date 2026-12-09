export * as Pagination from './index.parts'

export type * from './root/PaginationRoot'
export type * from './list/PaginationList'
export type * from './items/PaginationItems'
export type * from './item/PaginationItem'
export type * from './ellipsis/PaginationEllipsis'
export type * from './previous/PaginationPrevious'
export type * from './next/PaginationNext'
export type {
  PaginationEllipsisEntry,
  PaginationEntry,
  PaginationFixedItems,
  PaginationPageEntry,
} from './utils/range'

export * as PaginationRootDataAttributes from './root/PaginationRootDataAttributes'
export * as PaginationItemDataAttributes from './item/PaginationItemDataAttributes'
export * as PaginationPreviousDataAttributes from './previous/PaginationPreviousDataAttributes'
export * as PaginationNextDataAttributes from './next/PaginationNextDataAttributes'
