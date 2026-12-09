import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export type CalendarGridHeadRowState = Record<string, never>

export interface CalendarGridHeadRowProps extends BaseUIComponentProps<
  'tr',
  CalendarGridHeadRowState
> {}

/**
 * Row of weekday column headers inside `<Calendar.GridHead>`.
 * Renders a `<tr>` element.
 */
export function CalendarGridHeadRow(props: CalendarGridHeadRowProps): JSX.Element {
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

export namespace CalendarGridHeadRow {
  export type State = CalendarGridHeadRowState
  export type Props = CalendarGridHeadRowProps
}
