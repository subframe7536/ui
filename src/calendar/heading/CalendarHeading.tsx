import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useCalendarRootContext } from '../root/CalendarRootContext'
import type { CalendarView } from '../utils/types'

export interface CalendarHeadingState extends Record<string, unknown> {
  /**
   * Whether the calendar is disabled.
   */
  disabled: boolean
  /**
   * Active calendar view (`'day'`, `'month'`, or `'year'`).
   */
  view: CalendarView
}

export interface CalendarHeadingProps extends BaseUIComponentProps<'div', CalendarHeadingState> {
  /**
   * Optional 0-based visible month index when rendering per-month headings in a multi-month calendar.
   */
  monthIndex?: number | undefined
}

/**
 * Live-region heading displaying the formatted active month, year, or year range.
 * Renders a `<div>` element with `aria-live="polite"`.
 */
export function CalendarHeading(props: CalendarHeadingProps): JSX.Element {
  const rest = omit(props, 'monthIndex', 'children', 'render', 'class', 'style')
  const root = useCalendarRootContext()

  const resolvedText = (): string =>
    props.monthIndex !== undefined ? root.getMonthHeadingText(props.monthIndex) : root.headingText()

  const state: CalendarHeadingState = {
    get disabled() {
      return root.disabled()
    },
    get view() {
      return root.view()
    },
  }

  return (
    <Render
      {...rest}
      defaultTag="div"
      render={props.render}
      state={state}
      class={props.class}
      style={props.style}
      id={props.id ?? (props.monthIndex === undefined ? root.headingId() : undefined)}
      aria-live={props['aria-live'] ?? 'polite'}
      data-view={root.view()}
      data-disabled={root.disabled() || undefined}
    >
      {props.children ?? resolvedText()}
    </Render>
  )
}

export namespace CalendarHeading {
  export type State = CalendarHeadingState
  export type Props = CalendarHeadingProps
}
