import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'
import { createId } from '../shared/utils'

import { useDialogContext } from './dialog-context'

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
