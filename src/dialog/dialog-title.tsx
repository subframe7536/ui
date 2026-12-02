import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'
import { createId } from '../shared/utils'

import { useDialogContext } from './dialog-context'

export interface DialogTitleState extends Record<string, unknown> {}

export interface DialogTitleProps extends BaseUIComponentProps<'h2', DialogTitleState> {}

export function DialogTitle(props: DialogTitleProps): JSX.Element {
  const ctx = useDialogContext()
  const id = createId(() => props.id, 'dialog-title')

  createEffect(id, (resolvedId) => {
    ctx.setTitleId(resolvedId)
    return () => {
      ctx.setTitleId(undefined)
    }
  })

  const state = createMemo<DialogTitleState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'h2',
    userProps: props,
    state,
    internalProps: {
      get id() {
        return id()
      },
    },
  })
}
