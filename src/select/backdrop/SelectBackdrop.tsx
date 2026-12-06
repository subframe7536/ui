import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectBackdropState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
}

export interface SelectBackdropProps extends BaseUIComponentProps<'div', SelectBackdropState> {}

/**
 * An overlay displayed beneath the select popup.
 * Renders a `<div>` element.
 */
export function SelectBackdrop(props: SelectBackdropProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state: SelectBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      role="presentation"
      {...ctx.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace SelectBackdrop {
  export type Props = SelectBackdropProps
  export type State = SelectBackdropState
}
