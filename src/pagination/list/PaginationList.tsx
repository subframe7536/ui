import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePaginationRootContext } from '../root/PaginationRootContext'

export interface PaginationListState extends Record<string, unknown> {
  /**
   * The active 1-indexed page number.
   */
  value: number
  /**
   * The total number of pages.
   */
  count: number
  /**
   * Whether the pagination component is disabled.
   */
  disabled: boolean
}

export interface PaginationListProps extends BaseUIComponentProps<'ul', PaginationListState> {}

/**
 * Contains the list of pagination controls and page items.
 * Renders a `<ul>` element.
 */
export function PaginationList(props: PaginationListProps): JSX.Element {
  const root = usePaginationRootContext()

  const state: PaginationListState = {
    get value() {
      return root.value()
    },
    get count() {
      return root.count()
    },
    get disabled() {
      return root.disabled()
    },
  }

  return <Render defaultTag="ul" state={state} {...props} />
}

export namespace PaginationList {
  export type State = PaginationListState
  export type Props = PaginationListProps
}
