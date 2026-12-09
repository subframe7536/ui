import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import type { REASONS } from '../../internals/reasons'
import type { PaginationEntry } from '../utils/range'

export type PaginationRootChangeEventReason =
  | typeof REASONS.itemPress
  | typeof REASONS.triggerPress
  | typeof REASONS.imperativeAction
  | typeof REASONS.none

export type PaginationRootChangeEventDetails =
  BaseUIChangeEventDetails<PaginationRootChangeEventReason>

export interface PaginationRootContextValue {
  value: Accessor<number>
  count: Accessor<number>
  disabled: Accessor<boolean>
  items: Accessor<ReadonlyArray<PaginationEntry>>
  selectPage: (
    targetPage: number,
    reason: PaginationRootChangeEventReason,
    event?: Event,
    trigger?: Element,
  ) => void
}

export const [PaginationRootProvider, usePaginationRootContext] =
  createContextProvider<PaginationRootContextValue>('PaginationRoot')
