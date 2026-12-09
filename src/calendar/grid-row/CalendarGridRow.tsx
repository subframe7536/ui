import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export type CalendarGridRowState = Record<string, never>

export interface CalendarGridRowProps extends BaseUIComponentProps<'tr', CalendarGridRowState> {}

/**
 * A single row of calendar cells inside `<Calendar.GridBody>`.
 * Renders a `<tr>` element.
 */
export function CalendarGridRow(props: CalendarGridRowProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      {...rest}
      defaultTag="tr"
      render={props.render}
      state={EMPTY_STATE}
      class={props.class}
      style={props.style}
    />
  )
}

export namespace CalendarGridRow {
  export type State = CalendarGridRowState
  export type Props = CalendarGridRowProps
}
