import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface BreadcrumbsItemState extends Record<string, unknown> {}

export interface BreadcrumbsItemProps extends BaseUIComponentProps<'li', BreadcrumbsItemState> {}

const EMPTY_STATE: BreadcrumbsItemState = {}

/**
 * Represents a single entry in the breadcrumb trail.
 * Renders an `<li>` element.
 */
export function BreadcrumbsItem(props: BreadcrumbsItemProps): JSX.Element {
  return <Render defaultTag="li" state={EMPTY_STATE} {...props} />
}

export namespace BreadcrumbsItem {
  export type State = BreadcrumbsItemState
  export type Props = BreadcrumbsItemProps
}
