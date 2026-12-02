import type { JSX } from '@solidjs/web'
import { createMemo } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { TransitionStatus } from '../../internals/state-attributes'
import type { BaseUIComponentProps } from '../../internals/types'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogViewportState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
  nested: boolean
  nestedDialogOpen: boolean
}

export interface DialogViewportProps extends BaseUIComponentProps<'div', DialogViewportState> {}

export function DialogViewport(props: DialogViewportProps): JSX.Element {
  const ctx = useDialogContext()

  const state = createMemo<DialogViewportState>(() => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
    nested: ctx.nested(),
    nestedDialogOpen: ctx.nestedOpenDialogCount() > 0,
  }))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    dataAttrs: {
      get 'data-open'() {
        return ctx.transition.dataAttrs['data-open']
      },
      get 'data-closed'() {
        return ctx.transition.dataAttrs['data-closed']
      },
      get 'data-starting-style'() {
        return ctx.transition.dataAttrs['data-starting-style']
      },
      get 'data-ending-style'() {
        return ctx.transition.dataAttrs['data-ending-style']
      },
      get 'data-nested'() {
        return ctx.nested() ? '' : undefined
      },
      get 'data-nested-dialog-open'() {
        return ctx.nestedOpenDialogCount() > 0 ? '' : undefined
      },
    },
    internalProps: {
      role: 'presentation',
    },
  })
}

export namespace DialogViewport {
  export type Props = DialogViewportProps
  export type State = DialogViewportState
}
