import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../internals/button-behavior'
import { createControllableValue } from '../internals/controllable-value'
import { createChangeEventDetails } from '../internals/event-details'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import { composeHandlers, ensureBaseUIEvent } from '../internals/events'
import { REASONS } from '../internals/reasons'
import { useOptionalToggleGroupContext } from '../internals/toggle-group-context'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../internals/types'
import { callHandler, createId } from '../internals/utils'

export interface ToggleState extends Record<string, unknown> {
  /**
   * Whether the toggle is currently pressed.
   */
  pressed: boolean
  /**
   * Whether the toggle should ignore user interaction.
   */
  disabled: boolean
}

export type ToggleChangeEventReason = typeof REASONS.none

export type ToggleChangeEventDetails = BaseUIChangeEventDetails<ToggleChangeEventReason>

export interface ToggleProps<Value extends string = string>
  extends NativeButtonProps, BaseUIComponentProps<'button', ToggleState> {
  /**
   * Whether the toggle button is currently pressed.
   * This is the controlled counterpart of `defaultPressed`.
   */
  pressed?: boolean | undefined
  /**
   * Whether the toggle button is currently pressed.
   * This is the uncontrolled counterpart of `pressed`.
   * @default false
   */
  defaultPressed?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Callback fired when the pressed state is changed.
   */
  onPressedChange?: ((pressed: boolean, eventDetails: ToggleChangeEventDetails) => void) | undefined
  /**
   * A unique string that identifies the toggle when used
   * inside a toggle group.
   */
  value?: Value | undefined
}

/**
 * A two-state button that can be on or off.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Toggle](https://base-ui.com/react/components/toggle)
 */
export function Toggle<Value extends string = string>(props: ToggleProps<Value>): JSX.Element {
  // `|| undefined` handles cases where value is falsy (i.e. "")
  const value = createId(() => props.value || undefined)
  const groupContext = useOptionalToggleGroupContext()

  const disabled = () => Boolean(props.disabled || groupContext?.disabled())
  const isNativeButton = () => resolveIsNativeButton(props.nativeButton, props.render)

  const [pressed, setPressed] = createControllableValue<boolean, ToggleChangeEventDetails>({
    value: () => (groupContext ? groupContext.value().includes(value()) : props.pressed),
    defaultValue: () => Boolean(props.defaultPressed),
    onChange: (nextPressed, eventDetails) => {
      // `onPressedChange` runs before the group commits so that canceling here
      // can also veto the group value change, which shares this `eventDetails` object.
      props.onPressedChange?.(nextPressed, eventDetails)

      if (eventDetails.isCanceled) {
        return
      }

      const currentValue = value()
      if (currentValue) {
        groupContext?.setGroupValue(currentValue, nextPressed, eventDetails)
      }
    },
  })

  const [el, setEl] = createSignal<HTMLElement | null>(null)

  const behavior = createButtonBehavior({
    disabled,
    nativeButton: isNativeButton,
    tabIndex: () => {
      if (typeof props.tabindex === 'number' || typeof props.tabindex === 'string') {
        return props.tabindex
      }
      if (groupContext?.activeElement) {
        const active = groupContext.activeElement()
        const node = el()
        if (node) {
          return active === node ? 0 : -1
        }
      }
      return undefined
    },
  })

  const state = (): ToggleState => ({
    get disabled() {
      return disabled()
    },
    get pressed() {
      return pressed()
    },
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'pressed',
    'defaultPressed',
    'onPressedChange',
    'value',
    'form',
    'type',
    'tabindex',
    'class',
    'style',
    'onClick',
    'onMouseDown',
    'onPointerDown',
    'onKeyDown',
    'onKeyUp',
    'ref',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToggleState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <Render
      type={behavior.type()}
      role={behavior.role()}
      disabled={behavior.disabled()}
      aria-disabled={behavior.ariaDisabled()}
      aria-pressed={pressed() ? 'true' : 'false'}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={behavior.dataDisabled()}
      tabindex={behavior.tabIndex()}
      {...rest}
      ref={[props.ref, (node) => setEl(node as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={(event) => {
        // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
        behavior.handleClick(event, () => {
          composeHandlers(props.onClick, (ev) => {
            const nextPressed = !pressed()
            const details = createChangeEventDetails(REASONS.none, ev)
            setPressed(nextPressed, details)
          })(event)
        })
      }}
      onMouseDown={(event) => {
        if (disabled()) {
          return
        }
        if (props.onMouseDown) {
          callHandler(ensureBaseUIEvent(event), props.onMouseDown)
        }
      }}
      onPointerDown={(event) => {
        if (disabled()) {
          event.preventDefault()
          return
        }
        if (props.onPointerDown) {
          callHandler(ensureBaseUIEvent(event), props.onPointerDown)
        }
      }}
      onKeyDown={(event) => {
        if (disabled()) {
          behavior.handleKeyDown(event)
          return
        }
        composeHandlers(props.onKeyDown, behavior.handleKeyDown)(event)
      }}
      onKeyUp={(event) => {
        if (disabled()) {
          return
        }
        composeHandlers(props.onKeyUp, behavior.handleKeyUp)(event)
      }}
    />
  )
}

export namespace Toggle {
  export type State = ToggleState
  export type Props<TValue extends string = string> = ToggleProps<TValue>
  export type ChangeEventReason = ToggleChangeEventReason
  export type ChangeEventDetails = ToggleChangeEventDetails
}
