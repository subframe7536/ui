import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogDescriptionState extends Record<string, unknown> {}

export interface DialogDescriptionProps extends BaseUIComponentProps<'p', DialogDescriptionState> {}

export function DialogDescription(props: DialogDescriptionProps): JSX.Element {
  const ctx = useDialogContext()
  const id = createId(() => props.id, 'dialog-description')

  createEffect(id, (resolvedId) => {
    ctx.setDescriptionId(resolvedId)
    return () => {
      ctx.setDescriptionId(undefined)
    }
  })

  const state = createMemo<DialogDescriptionState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'p',
    userProps: props,
    state,
    internalProps: {
      get id() {
        return id()
      },
    },
  })
}

export namespace DialogDescription {
  export type Props = DialogDescriptionProps
  export type State = DialogDescriptionState
}
