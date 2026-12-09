import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface CalendarWeekNumberState extends Record<string, unknown> {
  /**
   * Week number for the row.
   */
  weekNumber: number
}

export interface CalendarWeekNumberProps extends BaseUIComponentProps<
  'th',
  CalendarWeekNumberState
> {
  /**
   * Week number to display (typically `week.weekNumber`).
   */
  weekNumber: number
}

/**
 * Row header displaying the week number for a `<Calendar.GridRow>`.
 * Renders a `<th scope="row">` element.
 */
export function CalendarWeekNumber(props: CalendarWeekNumberProps): JSX.Element {
  const rest = omit(props, 'weekNumber', 'children', 'render', 'class', 'style')

  const state: CalendarWeekNumberState = {
    get weekNumber() {
      return props.weekNumber
    },
  }

  return (
    <Render
      {...rest}
      defaultTag="th"
      render={props.render}
      state={state}
      class={props.class}
      style={props.style}
      scope={props.scope ?? 'row'}
      aria-label={props['aria-label'] ?? `Week ${props.weekNumber}`}
      data-week-number=""
    >
      {props.children ?? props.weekNumber}
    </Render>
  )
}

export namespace CalendarWeekNumber {
  export type State = CalendarWeekNumberState
  export type Props = CalendarWeekNumberProps
}
