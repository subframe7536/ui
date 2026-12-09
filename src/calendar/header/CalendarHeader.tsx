import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useCalendarRootContext } from '../root/CalendarRootContext'

export interface CalendarHeaderState extends Record<string, unknown> {
  /**
   * Whether the calendar is disabled.
   */
  disabled: boolean
}

export interface CalendarHeaderProps extends BaseUIComponentProps<'header', CalendarHeaderState> {}

/**
 * Container for the calendar navigation triggers and heading.
 * Renders a `<header>` element.
 */
export function CalendarHeader(props: CalendarHeaderProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')
  const root = useCalendarRootContext()

  const state: CalendarHeaderState = {
    get disabled() {
      return root.disabled()
    },
  }

  return (
    <Render
      {...rest}
      defaultTag="header"
      render={props.render}
      state={state}
      class={props.class}
      style={props.style}
      data-disabled={root.disabled() || undefined}
    />
  )
}

export namespace CalendarHeader {
  export type State = CalendarHeaderState
  export type Props = CalendarHeaderProps
}
