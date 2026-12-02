import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { TransitionStatus } from '../../internals/state-attributes'
import type { BaseUIComponentProps } from '../../internals/types'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogBackdropState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
}

export interface DialogBackdropProps extends BaseUIComponentProps<'div', DialogBackdropState> {}

export function DialogBackdrop(props: DialogBackdropProps): JSX.Element {
  const ctx = useDialogContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state = createMemo<DialogBackdropState>(() => ({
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

export namespace DialogBackdrop {
  export type Props = DialogBackdropProps
  export type State = DialogBackdropState
}
