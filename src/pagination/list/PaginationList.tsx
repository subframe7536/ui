import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePaginationRootContext } from '../root/PaginationRootContext'

export interface PaginationListState extends Record<string, unknown> {
  /**
   * The active 1-indexed page number.
   */
  page: number
  /**
   * The total number of items.
   */
  total: number
  /**
   * The number of items displayed per page.
   */
  pageSize: number
  /**
   * The computed total number of pages.
   */
  totalPages: number
  /**
   * Whether the pagination component is disabled.
   */
  disabled: boolean
}

export interface PaginationListProps extends BaseUIComponentProps<'div', PaginationListState> {}

/**
 * Contains the list of pagination controls and page items.
 * Renders a `<div>` element.
 */
export function PaginationList(props: PaginationListProps): JSX.Element {
  const root = usePaginationRootContext()

  const state: PaginationListState = {
    get page() {
      return root.page()
    },
    get total() {
      return root.total()
    },
    get pageSize() {
      return root.pageSize()
    },
    get totalPages() {
      return root.totalPages()
    },
    get disabled() {
      return root.disabled()
    },
  }

  return <Render defaultTag="div" state={state} {...props} />
}

export namespace PaginationList {
  export type State = PaginationListState
  export type Props = PaginationListProps
}
