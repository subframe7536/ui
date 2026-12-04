import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../internals/button-behavior'
import { composeHandlers, ensureBaseUIEvent } from '../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../internals/types'
import { callHandler } from '../internals/utils'

export interface ButtonState extends Record<string, unknown> {
  /**
   * Whether the button should ignore user interaction.
   */
  disabled: boolean
}

export interface ButtonProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ButtonState> {
  /**
   * Whether the button should be focusable when disabled.
   * @default false
   */
  focusableWhenDisabled?: boolean | undefined
}

/**
 * A button component that can be used to trigger actions.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Button](https://base-ui.com/react/components/button)
 */
export function Button(props: ButtonProps): JSX.Element {
  const disabled = () => Boolean(props.disabled)
  const focusableWhenDisabled = () => Boolean(props.focusableWhenDisabled)
  const isNativeButton = () => resolveIsNativeButton(props.nativeButton, props.render)

  const behavior = createButtonBehavior({
    disabled,
    focusableWhenDisabled,
    nativeButton: isNativeButton,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : undefined,
    type: () =>
      props.type === 'button' || props.type === 'submit' || props.type === 'reset'
        ? props.type
        : undefined,
  })

  const state = (): ButtonState => ({
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'focusableWhenDisabled',
    'type',
    'tabindex',
    'class',
    'style',
    'onClick',
    'onMouseDown',
    'onPointerDown',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ButtonState) => JSX.Element)(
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
      data-disabled={behavior.dataDisabled()}
      tabindex={behavior.tabIndex()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={(event) => {
        // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
        behavior.handleClick(event, (ev) => {
          if (props.onClick) {
            callHandler(ensureBaseUIEvent(ev), props.onClick)
          }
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

export namespace Button {
  export type State = ButtonState
  export type Props = ButtonProps
}
