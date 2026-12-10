import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface BreadcrumbsSeparatorState extends Record<string, unknown> {}

export interface BreadcrumbsSeparatorProps extends BaseUIComponentProps<
  'li',
  BreadcrumbsSeparatorState
> {}

const EMPTY_STATE: BreadcrumbsSeparatorState = {}

/**
 * Visually separates adjacent breadcrumb items while preserving valid `<ol>` list semantics.
 * Renders an `<li role="presentation" aria-hidden="true">` element with no hardcoded glyph.
 */
export function BreadcrumbsSeparator(props: BreadcrumbsSeparatorProps): JSX.Element {
  const rest = omit(props, 'role', 'aria-hidden')

  return (
    <Render
      defaultTag="li"
      state={EMPTY_STATE}
      role={props.role ?? 'presentation'}
      aria-hidden={props['aria-hidden'] ?? 'true'}
      {...rest}
    />
  )
}

export namespace BreadcrumbsSeparator {
  export type State = BreadcrumbsSeparatorState
  export type Props = BreadcrumbsSeparatorProps
}
