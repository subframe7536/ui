import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, Show, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxClearState extends Record<string, unknown> {
  /**
   * Whether the corresponding popup is open.
   */
  open: boolean
  /**
   * Whether the button is disabled.
   */
  disabled: boolean
  /**
   * Whether the clear button is visible.
   */
  visible: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface ComboboxClearProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ComboboxClearState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the clear button should remain mounted in the DOM when not visible.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Clears the value when clicked.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxClear(props: ComboboxClearProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const [el, setEl] = createSignal<HTMLButtonElement>()

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const visible = createMemo(() => {
    if (ctx.selectionMode() === 'none') {
      return ctx.inputValue() !== ''
    }
    return ctx.hasSelectedValue() || ctx.inputValue() !== ''
  })

  const transition = createTransitionStatus({
    open: visible,
  })

  createEffect(el, (node) => {
    ctx.setClearElement(node)
    if (!node) {
      return
    }
    const release = transition.registerElement(node)
    return () => {
      release()
      if (untrack(ctx.clearElement) === node) {
        ctx.setClearElement(undefined)
      }
    }
  })

  const buttonBehavior = createButtonBehavior({
    nativeButton: () =>
      props.nativeButton ?? (props.render === undefined || props.render === 'button'),
    disabled: () => disabled() || ctx.readOnly(),
    focusableWhenDisabled: () => false,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? -1 : (props.tabindex ?? -1)),
    type: () =>
      props.type === 'submit' || props.type === 'reset' || props.type === 'button'
        ? props.type
        : undefined,
  })

  const state: ComboboxClearState = {
    get open() {
      return ctx.open()
    },
    get disabled() {
      return disabled()
    },
    get visible() {
      return visible()
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'keepMounted',
    'class',
    'style',
    'ref',
    'onClick',
    'onMouseDown',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <Show when={props.keepMounted || transition.mounted()}>
      <Render
        defaultTag="button"
        render={props.render}
        state={state}
        type={buttonBehavior.type()}
        disabled={buttonBehavior.disabled()}
        aria-disabled={buttonBehavior.ariaDisabled()}
        role={buttonBehavior.role()}
        tabindex={buttonBehavior.tabIndex()}
        aria-hidden={!visible() ? 'true' : undefined}
        data-popup-open={ctx.open() ? '' : undefined}
        data-disabled={disabled() ? '' : undefined}
        data-visible={visible() ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
        onMouseDown={composeHandlers(props.onMouseDown, (event) => {
          event.preventDefault()
        })}
        onClick={composeHandlers(props.onClick, (event) => {
          buttonBehavior.handleClick(event, (ev) => {
            ctx.handleClear(ev)
          })
        })}
        onKeyDown={composeHandlers(props.onKeyDown, (event) => {
          buttonBehavior.handleKeyDown(event)
        })}
        onKeyUp={composeHandlers(props.onKeyUp, (event) => {
          buttonBehavior.handleKeyUp(event)
        })}
      />
    </Show>
  )
}

export namespace ComboboxClear {
  export type State = ComboboxClearState
  export type Props = ComboboxClearProps
}
