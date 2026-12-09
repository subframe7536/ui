import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { createElementSetterRef } from '../../internals/element-ref'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useCalendarCellContext } from '../cell/CalendarCellContext'
import { useCalendarRootContext } from '../root/CalendarRootContext'
import { formatCalendarDate } from '../utils/date'
import { formatDateLabel, formatMonthName, formatMonthYear, formatYearLabel } from '../utils/format'
import type { CalendarDate, CalendarView } from '../utils/types'

export interface CalendarCellTriggerState extends Record<string, unknown> {
  /**
   * The calendar date represented by this trigger.
   */
  date: CalendarDate
  /**
   * The view this trigger belongs to (`'day'`, `'month'`, or `'year'`).
   */
  view: CalendarView
  /**
   * Whether the cell is currently selected.
   */
  selected: boolean
  /**
   * Whether the cell is disabled.
   */
  disabled: boolean
  /**
   * Whether the date is marked unavailable.
   */
  unavailable: boolean
  /**
   * Whether the day falls outside the surrounding grid's month (day view only).
   */
  outsideMonth: boolean
  /**
   * Whether the cell represents today (day view) or the current month/year.
   */
  today: boolean
  /**
   * Whether this trigger is the active roving-focus target.
   */
  focused: boolean
  /**
   * Whether the cell falls inside the selected range.
   */
  inRange: boolean
  /**
   * Whether the cell is the start of the selected range.
   */
  rangeStart: boolean
  /**
   * Whether the cell is the end of the selected range.
   */
  rangeEnd: boolean
  /**
   * Whether the cell falls inside the hover/focus range preview.
   */
  highlighted: boolean
  /**
   * Whether the cell is the start of the hover/focus range preview.
   */
  highlightedRangeStart: boolean
  /**
   * Whether the cell is the end of the hover/focus range preview.
   */
  highlightedRangeEnd: boolean
  /**
   * Whether the cell falls on a weekend day (day view only).
   */
  weekend: boolean
}

export interface CalendarCellTriggerProps
  extends BaseUIComponentProps<'button', CalendarCellTriggerState>, NativeButtonProps {}

function getRegistrationKey(view: CalendarView, date: CalendarDate): string {
  if (view === 'day') {
    return formatCalendarDate(date)
  }
  if (view === 'month') {
    return `${String(date.year).padStart(4, '0')}-${String(date.month).padStart(2, '0')}`
  }
  return String(date.year).padStart(4, '0')
}

/**
 * Interactive button inside `<Calendar.Cell>` that carries roving `tabindex`,
 * keyboard grid navigation, and date/month/year selection.
 * Renders a `<button>` element.
 */
export function CalendarCellTrigger(props: CalendarCellTriggerProps): JSX.Element {
  const rest = omit(
    props,
    'nativeButton',
    'disabled',
    'type',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
    'onPointerEnter',
    'onFocus',
    'children',
    'render',
    'class',
    'style',
    'ref',
  )

  const root = useCalendarRootContext()
  const cell = useCalendarCellContext()
  const [element, setElement] = createSignal<HTMLElement | null>(null)

  const isDisabled = (): boolean => Boolean(props.disabled || cell.disabled())
  const isBlocked = (): boolean => isDisabled() || cell.unavailable()

  // Keep disabled/unavailable cells focusable via roving tabindex so screen reader users
  // can navigate across the grid and hear disabled/unavailable status cleanly.
  const button = createButtonBehavior({
    disabled: isBlocked,
    focusableWhenDisabled: () => !root.disabled(),
    nativeButton: () => props.nativeButton ?? true,
    tabIndex: () => props.tabindex ?? (!root.disabled() && cell.focused() ? 0 : -1),
    type: () => props.type,
  })

  createEffect(
    () => [element(), cell.view(), cell.date(), cell.outsideMonth()] as const,
    ([el, v, d, isOutside]) => {
      if (!el || (v === 'day' && isOutside)) {
        return
      }
      const key = getRegistrationKey(v, d)
      root.registerCellElement(v, key, el)
      return () => {
        root.registerCellElement(v, key, null)
      }
    },
  )

  const defaultLabel = (): string => {
    const v = cell.view()
    const d = cell.date()
    if (v === 'day') {
      return String(d.day)
    }
    if (v === 'month') {
      return formatMonthName(d.year, d.month, root.locale(), 'short')
    }
    return formatYearLabel(d.year, root.locale())
  }

  const ariaLabel = (): string => {
    const v = cell.view()
    const d = cell.date()
    if (v === 'day') {
      return formatDateLabel(d, root.locale())
    }
    if (v === 'month') {
      return formatMonthYear(d, root.locale())
    }
    return formatYearLabel(d.year, root.locale())
  }

  const state: CalendarCellTriggerState = {
    get date() {
      return cell.date()
    },
    get view() {
      return cell.view()
    },
    get selected() {
      return cell.selected()
    },
    get disabled() {
      return isDisabled()
    },
    get unavailable() {
      return cell.unavailable()
    },
    get outsideMonth() {
      return cell.outsideMonth()
    },
    get today() {
      return cell.today()
    },
    get focused() {
      return cell.focused()
    },
    get inRange() {
      return cell.inRange()
    },
    get rangeStart() {
      return cell.rangeStart()
    },
    get rangeEnd() {
      return cell.rangeEnd()
    },
    get highlighted() {
      return cell.highlighted()
    },
    get highlightedRangeStart() {
      return cell.highlightedRangeStart()
    },
    get highlightedRangeEnd() {
      return cell.highlightedRangeEnd()
    },
    get weekend() {
      return cell.weekend()
    },
  }

  const setTriggerRef = createElementSetterRef(setElement)

  return (
    <Render
      {...rest}
      defaultTag="button"
      render={props.render}
      state={state}
      class={props.class}
      style={props.style}
      ref={[props.ref, setTriggerRef]}
      type={button.type()}
      role={props.role ?? button.role()}
      tabindex={button.tabIndex()}
      disabled={button.disabled()}
      aria-label={props['aria-label'] ?? ariaLabel()}
      aria-current={cell.today() ? 'date' : undefined}
      aria-disabled={isBlocked() ? 'true' : undefined}
      data-selected={cell.selected() || undefined}
      data-disabled={isDisabled() || undefined}
      data-unavailable={cell.unavailable() || undefined}
      data-outside-month={cell.outsideMonth() || undefined}
      data-today={cell.today() || undefined}
      data-focused={cell.focused() || undefined}
      data-in-range={cell.inRange() || undefined}
      data-range-start={cell.rangeStart() || undefined}
      data-range-end={cell.rangeEnd() || undefined}
      data-highlighted={cell.highlighted() || undefined}
      data-highlighted-range-start={cell.highlightedRangeStart() || undefined}
      data-highlighted-range-end={cell.highlightedRangeEnd() || undefined}
      data-weekend={cell.weekend() || undefined}
      onClick={composeHandlers(props.onClick, (event) => {
        button.handleClick(event, (e) => {
          const v = cell.view()
          const d = cell.date()
          if (v === 'day') {
            root.selectDate(d, e, e.currentTarget instanceof Element ? e.currentTarget : undefined)
          } else if (v === 'month') {
            root.selectMonth(
              d.year,
              d.month,
              e,
              e.currentTarget instanceof Element ? e.currentTarget : undefined,
            )
          } else {
            root.selectYear(
              d.year,
              e,
              e.currentTarget instanceof Element ? e.currentTarget : undefined,
            )
          }
        })
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        root.handleGridKeyDown(cell.view(), cell.date(), event)
        if (!event.defaultPrevented) {
          button.handleKeyDown(event)
        }
      })}
      onKeyUp={composeHandlers(props.onKeyUp, (event) => {
        button.handleKeyUp(event)
      })}
      onPointerEnter={composeHandlers(props.onPointerEnter, () => {
        if (cell.view() === 'day' && root.mode() === 'range' && !isBlocked()) {
          root.setHoveredDate(cell.date())
        }
      })}
      onFocus={composeHandlers(props.onFocus, () => {
        if (cell.view() === 'day' && root.mode() === 'range' && !isBlocked()) {
          root.setHoveredDate(cell.date())
        }
      })}
    >
      {props.children ?? defaultLabel()}
    </Render>
  )
}

export namespace CalendarCellTrigger {
  export type State = CalendarCellTriggerState
  export type Props = CalendarCellTriggerProps
}
