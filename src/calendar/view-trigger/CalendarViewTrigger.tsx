import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useCalendarRootContext } from '../root/CalendarRootContext'
import type { CalendarView } from '../utils/types'

export interface CalendarViewTriggerState extends Record<string, unknown> {
  /**
   * Whether switching view is disabled.
   */
  disabled: boolean
  /**
   * Active calendar view (`'day'`, `'month'`, or `'year'`).
   */
  view: CalendarView
}

export interface CalendarViewTriggerProps
  extends BaseUIComponentProps<'button', CalendarViewTriggerState>, NativeButtonProps {
  /**
   * Explicit target view to switch to. When omitted, steps up one level (`day -> month -> year`).
   */
  targetView?: CalendarView | undefined
}

/**
 * Button that switches the calendar to a higher-level view (`day` -> `month` -> `year`)
 * or to an explicit `targetView`. Renders a `<button>` element.
 */
export function CalendarViewTrigger(props: CalendarViewTriggerProps): JSX.Element {
  const rest = omit(
    props,
    'targetView',
    'nativeButton',
    'disabled',
    'type',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
    'children',
    'render',
    'class',
    'style',
  )

  const root = useCalendarRootContext()

  const isDisabled = (): boolean => {
    if (props.disabled || root.disabled()) {
      return true
    }
    if (props.targetView !== undefined) {
      return root.view() === props.targetView
    }
    return !root.canStepUpView()
  }

  const button = createButtonBehavior({
    disabled: isDisabled,
    nativeButton: () => props.nativeButton ?? true,
    tabIndex: () => props.tabindex,
    type: () => props.type,
  })

  const state: CalendarViewTriggerState = {
    get disabled() {
      return isDisabled()
    },
    get view() {
      return root.view()
    },
  }

  return (
    <Render
      {...rest}
      defaultTag="button"
      render={props.render}
      state={state}
      class={props.class}
      style={props.style}
      type={button.type()}
      role={props.role ?? button.role()}
      tabindex={button.tabIndex()}
      disabled={button.disabled()}
      aria-disabled={button.ariaDisabled()}
      aria-live={props['aria-live'] ?? 'polite'}
      data-view={root.view()}
      data-disabled={button.dataDisabled()}
      onClick={composeHandlers(props.onClick, (event) => {
        if (button.handleClick(event)) {
          root.stepUpView(
            props.targetView,
            event,
            event.currentTarget instanceof Element ? event.currentTarget : undefined,
          )
        }
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        button.handleKeyDown(event)
      })}
      onKeyUp={composeHandlers(props.onKeyUp, (event) => {
        button.handleKeyUp(event)
      })}
    >
      {props.children ?? root.headingText()}
    </Render>
  )
}

export namespace CalendarViewTrigger {
  export type State = CalendarViewTriggerState
  export type Props = CalendarViewTriggerProps
}
