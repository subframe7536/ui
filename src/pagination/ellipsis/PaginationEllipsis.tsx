import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePaginationRootContext } from '../root/PaginationRootContext'

export interface PaginationEllipsisState extends Record<string, unknown> {}

export interface PaginationEllipsisProps extends BaseUIComponentProps<
  'span',
  PaginationEllipsisState
> {}

const EMPTY_STATE: PaginationEllipsisState = {}

/**
 * Indicates truncated page numbers between visible page ranges.
 * Renders a `<span>` element.
 */
export function PaginationEllipsis(props: PaginationEllipsisProps): JSX.Element {
  usePaginationRootContext()

  const rest = omit(props, 'aria-hidden')

  return (
    <Render
      defaultTag="span"
      state={EMPTY_STATE}
      aria-hidden={props['aria-hidden'] ?? 'true'}
      {...rest}
    />
  )
}

export namespace PaginationEllipsis {
  export type State = PaginationEllipsisState
  export type Props = PaginationEllipsisProps
}
