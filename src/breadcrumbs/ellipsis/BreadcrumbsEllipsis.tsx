import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface BreadcrumbsEllipsisState extends Record<string, unknown> {}

export interface BreadcrumbsEllipsisProps extends BaseUIComponentProps<
  'span',
  BreadcrumbsEllipsisState
> {}

const EMPTY_STATE: BreadcrumbsEllipsisState = {}

/**
 * Indicates collapsed breadcrumb items between visible trail segments.
 * Renders a `<span aria-hidden="true">` element by default and can be customized via `render`
 * (for example, as a `Menu.Trigger` or `Popover.Trigger`).
 */
export function BreadcrumbsEllipsis(props: BreadcrumbsEllipsisProps): JSX.Element {
  const rest = omit(props, 'aria-hidden')
  const ariaHidden = () => ('aria-hidden' in props ? props['aria-hidden'] : 'true')

  return <Render defaultTag="span" state={EMPTY_STATE} aria-hidden={ariaHidden()} {...rest} />
}

export namespace BreadcrumbsEllipsis {
  export type State = BreadcrumbsEllipsisState
  export type Props = BreadcrumbsEllipsisProps
}
