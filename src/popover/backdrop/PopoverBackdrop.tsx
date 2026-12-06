import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverBackdropState extends Record<string, unknown> {
  /**
   * Whether the popover is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PopoverBackdropProps extends BaseUIComponentProps<'div', PopoverBackdropState> {}

/**
 * An overlay displayed beneath the popover.
 * Renders a `<div>` element.
 */
export function PopoverBackdrop(props: PopoverBackdropProps): JSX.Element {
  const ctx = usePopoverContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state: PopoverBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const baseStyle: JSX.CSSProperties = {
      'pointer-events': ctx.openReason() === REASONS.triggerHover ? 'none' : undefined,
      'user-select': 'none',
      '-webkit-user-select': 'none',
    }
    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      const pointerPart = ctx.openReason() === REASONS.triggerHover ? 'pointer-events:none;' : ''
      return `${pointerPart}user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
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
  )
}

export namespace PopoverBackdrop {
  export type Props = PopoverBackdropProps
  export type State = PopoverBackdropState
}
