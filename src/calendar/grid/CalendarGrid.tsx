import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useCalendarRootContext } from '../root/CalendarRootContext'
import { addMonthsToYearMonth } from '../utils/date'
import type { CalendarView, CalendarYearMonth } from '../utils/types'

import { CalendarGridContextProvider } from './CalendarGridContext'
import type { CalendarGridContextValue } from './CalendarGridContext'

export interface CalendarGridState extends Record<string, unknown> {
  /**
   * The view this grid represents (`'day'`, `'month'`, or `'year'`).
   */
  view: CalendarView
  /**
   * Whether the calendar is disabled.
   */
  disabled: boolean
  /**
   * Whether the calendar is read-only.
   */
  readOnly: boolean
}

export interface CalendarGridProps extends BaseUIComponentProps<'table', CalendarGridState> {
  /**
   * Calendar view this grid belongs to. Automatically hides when `<Calendar.Root>` is in a different view.
   * @default 'day'
   */
  view?: CalendarView | undefined
  /**
   * 0-based index of the visible month for multi-month `'day'` view layouts.
   * @default 0
   */
  monthIndex?: number | undefined
}

/**
 * Accessible calendar grid (`role="grid"`) for day, month, or year selection.
 * Renders a `<table>` element when its `view` matches `<Calendar.Root>`'s active view.
 */
export function CalendarGrid(props: CalendarGridProps): JSX.Element {
  const rest = omit(props, 'view', 'monthIndex', 'onPointerLeave', 'render', 'class', 'style')
  const root = useCalendarRootContext()

  const gridView = (): CalendarView => props.view ?? 'day'
  const monthIndex = (): number => Math.max(0, Math.trunc(props.monthIndex ?? 0))
  const month = (): CalendarYearMonth => addMonthsToYearMonth(root.visibleMonth(), monthIndex())

  const isMultiSelectable = (): 'true' | undefined =>
    gridView() === 'day' && root.mode() !== 'single' ? 'true' : undefined

  const gridContext: CalendarGridContextValue = {
    view: gridView,
    monthIndex,
    month,
  }

  const state: CalendarGridState = {
    get view() {
      return gridView()
    },
    get disabled() {
      return root.disabled()
    },
    get readOnly() {
      return root.readOnly()
    },
  }

  return (
    <Show when={root.view() === gridView()}>
      <CalendarGridContextProvider value={gridContext}>
        <Render
          {...rest}
          defaultTag="table"
          render={props.render}
          state={state}
          class={props.class}
          style={props.style}
          role={props.role ?? 'grid'}
          aria-labelledby={props['aria-labelledby'] ?? root.headingId()}
          aria-multiselectable={props['aria-multiselectable'] ?? isMultiSelectable()}
          aria-disabled={root.disabled() ? 'true' : undefined}
          aria-readonly={root.readOnly() ? 'true' : undefined}
          data-view={gridView()}
          data-disabled={root.disabled() || undefined}
          data-readonly={root.readOnly() || undefined}
          onPointerLeave={composeHandlers(props.onPointerLeave, () => {
            if (gridView() === 'day' && root.mode() === 'range') {
              root.setHoveredDate(null)
            }
          })}
        />
      </CalendarGridContextProvider>
    </Show>
  )
}

export namespace CalendarGrid {
  export type State = CalendarGridState
  export type Props = CalendarGridProps
}
