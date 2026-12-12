import type { JSX } from '@solidjs/web'
import { For, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import { usePaginationRootContext } from '../root/PaginationRootContext'
import type { PaginationEntry } from '../utils/range'

export interface PaginationItemsProps {
  /**
   * A render function invoked for each computed pagination entry (page or ellipsis).
   * Receives a reactive `index` accessor so keyed items observe position shifts
   * without losing DOM identity or focus.
   */
  children: (item: PaginationEntry, index: Accessor<number>) => JSX.Element
}

function getPaginationEntryKey(entry: PaginationEntry): string {
  return entry.type === 'page' ? `page-${entry.page}` : `ellipsis-${entry.position}`
}

/**
 * Renders the computed sequence of page items and ellipses for the pagination component.
 * Does not render a DOM element of its own.
 */
export function PaginationItems(props: PaginationItemsProps): JSX.Element {
  const root = usePaginationRootContext()

  return (
    <For each={root.items()} keyed={getPaginationEntryKey}>
      {(item, index) => <>{props.children(untrack(item), index)}</>}
    </For>
  )
}

export namespace PaginationItems {
  export type Props = PaginationItemsProps
}
