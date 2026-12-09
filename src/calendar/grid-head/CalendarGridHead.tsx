import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export type CalendarGridHeadState = Record<string, never>

export interface CalendarGridHeadProps extends BaseUIComponentProps<
  'thead',
  CalendarGridHeadState
> {}

/**
 * Groups weekday column headers inside `<Calendar.Grid>`.
 * Renders a `<thead>` element.
 */
export function CalendarGridHead(props: CalendarGridHeadProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      {...rest}
      defaultTag="thead"
      render={props.render}
      state={EMPTY_STATE}
      class={props.class}
      style={props.style}
    />
  )
}

export namespace CalendarGridHead {
  export type State = CalendarGridHeadState
  export type Props = CalendarGridHeadProps
}
