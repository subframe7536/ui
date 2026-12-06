import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useDialogContext } from '../root/DialogRootContext'

export interface DialogBackdropState extends Record<string, unknown> {
  /**
   * Whether the dialog is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface DialogBackdropProps extends BaseUIComponentProps<'div', DialogBackdropState> {
  /**
   * Whether the backdrop is forced to render even when nested.
   * @default false
   */
  forceRender?: boolean | undefined
}

/**
 * An overlay displayed beneath the popup.
 * Renders a `<div>` element.
 */
export function DialogBackdrop(props: DialogBackdropProps): JSX.Element {
  const ctx = useDialogContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const shouldRender = () => Boolean(props.forceRender) || !ctx.nested()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    ctx.setBackdropElement(node)
    const unregisterTransition = ctx.transition.registerElement(node)
    return () => {
      unregisterTransition()
      if (untrack(ctx.backdropElement) === node) {
        ctx.setBackdropElement(undefined)
      }
    }
  })

  const state: DialogBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'forceRender', 'class', 'style', 'ref')

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      return `user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      'user-select': 'none',
      '-webkit-user-select': 'none',
      ...userStyle,
    }
  }

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="div"
        render={props.render}
        state={state}
        role="presentation"
        hidden={!ctx.mounted() ? true : undefined}
        {...ctx.transition.dataAttrs}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={resolvedStyle()}
      />
    </Show>
  )
}

export namespace DialogBackdrop {
  export type Props = DialogBackdropProps
  export type State = DialogBackdropState
}
