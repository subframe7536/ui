import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'

import { useToastProviderContext } from '../provider/ToastProviderContext'
import { useToastRootContext } from '../root/ToastRootContext'

export interface ToastCloseState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastCloseProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ToastCloseState> {}

/**
 * Closes the toast when clicked.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastClose(props: ToastCloseProps): JSX.Element {
  const ctx = useToastProviderContext()
  const rootCtx = useToastRootContext()

  const [hasFocus, setHasFocus] = createSignal(false)

  const isNativeButton = () => resolveIsNativeButton(props.nativeButton, props.render)

  const button = createButtonBehavior({
    disabled: () => Boolean(props.disabled),
    nativeButton: isNativeButton,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : undefined,
    type: () => props.type as 'button' | 'submit' | 'reset' | undefined,
  })

  const state = (): ToastCloseState => ({
    type: rootCtx.toast().type,
  })

  const renderState: ToastCloseState = {
    get type() {
      return rootCtx.toast().type
    },
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'disabled',
    'nativeButton',
    'ref',
    'type',
    'tabindex',
    'onClick',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToastCloseState) => JSX.Element)(
          p as Record<string, unknown>,
          renderState,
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
      aria-hidden={!rootCtx.expanded() && !hasFocus() ? 'true' : 'false'}
      data-type={rootCtx.toast().type}
      {...rest}
      type={button.type()}
      disabled={button.disabled()}
      aria-disabled={button.ariaDisabled()}
      data-disabled={button.dataDisabled()}
      role={button.role()}
      tabindex={button.tabIndex()}
      ref={props.ref}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        button.handleClick(event, () => {
          ctx.closeToast(untrack(() => rootCtx.toast().id))
        })
      })}
      onFocus={composeHandlers(props.onFocus, () => {
        setHasFocus(true)
      })}
      onBlur={composeHandlers(props.onBlur, () => {
        setHasFocus(false)
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        button.handleKeyDown(event)
      })}
      onKeyUp={composeHandlers(props.onKeyUp, (event) => {
        button.handleKeyUp(event)
      })}
    />
  )
}

export namespace ToastClose {
  export type State = ToastCloseState
  export type Props = ToastCloseProps
}
