import type { JSX } from '@solidjs/web'
import { For, untrack } from 'solid-js'

import { usePaginationRootContext } from '../root/PaginationRootContext'
import type { PaginationEntry } from '../utils/range'

export interface PaginationItemsProps {
  /**
   * A render function invoked for each computed pagination entry (page or ellipsis).
   */
  children: (item: PaginationEntry, index: number) => JSX.Element
}

/**
 * Renders the computed sequence of page items and ellipses for the pagination component.
 * Does not render a DOM element of its own.
 */
function getPaginationEntryKey(entry: PaginationEntry): string {
  return entry.type === 'page' ? `page-${entry.page}` : `ellipsis-${entry.position}`
}

export function PaginationItems(props: PaginationItemsProps): JSX.Element {
  const root = usePaginationRootContext()

  return (
    <For each={root.items()} keyed={getPaginationEntryKey}>
      {(item, index) => props.children(untrack(item), untrack(index))}
    </For>
  )
}

export namespace PaginationItems {
  export type Props = PaginationItemsProps
}
