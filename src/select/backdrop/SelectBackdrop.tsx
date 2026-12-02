import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { TransitionStatus } from '../../internals/state-attributes'
import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectBackdropState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
}

export interface SelectBackdropProps extends BaseUIComponentProps<'div', SelectBackdropState> {}

export function SelectBackdrop(props: SelectBackdropProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state = createMemo<SelectBackdropState>(() => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
  }))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalRef: setEl,
    dataAttrs: ctx.transition.dataAttrs,
    internalProps: {
      role: 'presentation',
    },
  })
}

export namespace SelectBackdrop {
  export type Props = SelectBackdropProps
  export type State = SelectBackdropState
}
