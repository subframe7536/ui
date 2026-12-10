import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface BreadcrumbsListState extends Record<string, unknown> {}

export interface BreadcrumbsListProps extends BaseUIComponentProps<'ol', BreadcrumbsListState> {}

const EMPTY_STATE: BreadcrumbsListState = {}

/**
 * Contains the ordered list of breadcrumb items and separators.
 * Renders an `<ol>` element.
 */
export function BreadcrumbsList(props: BreadcrumbsListProps): JSX.Element {
  return <Render defaultTag="ol" state={EMPTY_STATE} {...props} />
}

export namespace BreadcrumbsList {
  export type State = BreadcrumbsListState
  export type Props = BreadcrumbsListProps
}
