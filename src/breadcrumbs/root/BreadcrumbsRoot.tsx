import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface BreadcrumbsRootState extends Record<string, unknown> {}

export interface BreadcrumbsRootProps extends BaseUIComponentProps<'nav', BreadcrumbsRootState> {}

const EMPTY_STATE: BreadcrumbsRootState = {}

/**
 * Groups all parts of the breadcrumbs navigation landmark.
 * Renders a `<nav>` element with `aria-label="Breadcrumb"` by default.
 */
export function BreadcrumbsRoot(props: BreadcrumbsRootProps): JSX.Element {
  const rest = omit(props, 'aria-label')

  return (
    <Render
      defaultTag="nav"
      state={EMPTY_STATE}
      aria-label={props['aria-label'] ?? 'Breadcrumb'}
      {...rest}
    />
  )
}

export namespace BreadcrumbsRoot {
  export type State = BreadcrumbsRootState
  export type Props = BreadcrumbsRootProps
}
