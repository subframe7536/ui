import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { callHandler } from '../../internals/utils'

import { useToastRootContext } from '../root/ToastRootContext'
import { isRenderableNode } from '../utils/isRenderableNode'

export interface ToastActionState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastActionProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ToastActionState> {}

/**
 * Performs an action when clicked.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastAction(props: ToastActionProps): JSX.Element {
  const rootCtx = useToastRootContext()

  const actionProps = () => rootCtx.toast().actionProps
  const computedChildren = () => actionProps()?.children ?? props.children
  const shouldRender = () => isRenderableNode(computedChildren())

  const isNativeButton = () => resolveIsNativeButton(props.nativeButton, props.render)
  const isDisabled = () => Boolean(props.disabled ?? actionProps()?.disabled)

  const button = createButtonBehavior({
    disabled: isDisabled,
    nativeButton: isNativeButton,
    tabIndex: () => {
      const value = props.tabindex ?? actionProps()?.tabindex
      return typeof value === 'number' || typeof value === 'string' ? value : undefined
    },
    type: () => (props.type ?? actionProps()?.type) as 'button' | 'submit' | 'reset' | undefined,
  })

  const state = (): ToastActionState => ({
    type: rootCtx.toast().type,
  })

  const renderState: ToastActionState = {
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
    'children',
    'ref',
    'type',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  const mergedActionRest = () => {
    const ap = actionProps()
    if (!ap) {
      return undefined
    }
    const {
      children: _c,
      disabled: _d,
      type: _t,
      tabindex: _ti,
      onClick: _oc,
      onKeyDown: _okd,
      onKeyUp: _oku,
      ...otherActionProps
    } = ap
    return otherActionProps
  }

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToastActionState) => JSX.Element)(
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
    <Show when={shouldRender()}>
      <Render
        data-type={rootCtx.toast().type}
        {...rest}
        {...mergedActionRest()}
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
          button.handleClick(event, (ev) => {
            const actionOnClick = actionProps()?.onClick
            if (actionOnClick) {
              callHandler(ev, actionOnClick)
            }
          })
        })}
        onKeyDown={composeHandlers(props.onKeyDown, (event) => {
          const actionOnKeyDown = actionProps()?.onKeyDown
          if (actionOnKeyDown) {
            callHandler(event, actionOnKeyDown)
          }
          button.handleKeyDown(event)
        })}
        onKeyUp={composeHandlers(props.onKeyUp, (event) => {
          const actionOnKeyUp = actionProps()?.onKeyUp
          if (actionOnKeyUp) {
            callHandler(event, actionOnKeyUp)
          }
          button.handleKeyUp(event)
        })}
      >
        {computedChildren()}
      </Render>
    </Show>
  )
}

export namespace ToastAction {
  export type State = ToastActionState
  export type Props = ToastActionProps
}
