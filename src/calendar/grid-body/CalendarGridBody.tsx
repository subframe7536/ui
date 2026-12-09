import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export type CalendarGridBodyState = Record<string, never>

export interface CalendarGridBodyProps extends BaseUIComponentProps<
  'tbody',
  CalendarGridBodyState
> {}

/**
 * Body container for calendar rows inside `<Calendar.Grid>`.
 * Renders a `<tbody>` element.
 */
export function CalendarGridBody(props: CalendarGridBodyProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      {...rest}
      defaultTag="tbody"
      render={props.render}
      state={EMPTY_STATE}
      class={props.class}
      style={props.style}
    />
  )
}

export namespace CalendarGridBody {
  export type State = CalendarGridBodyState
  export type Props = CalendarGridBodyProps
}
