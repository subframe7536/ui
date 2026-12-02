import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'
import { createId } from '../shared/utils'

import { useOptionalSelectGroupContext } from './select-context'

export interface SelectGroupLabelState extends Record<string, unknown> {}

export interface SelectGroupLabelProps extends BaseUIComponentProps<'div', SelectGroupLabelState> {}

export function SelectGroupLabel(props: SelectGroupLabelProps): JSX.Element {
  const groupCtx = useOptionalSelectGroupContext()
  const id = createId(() => props.id, 'select-group-label')

  createEffect(id, (resolvedId) => {
    groupCtx?.setLabelId(resolvedId)
    return () => {
      groupCtx?.setLabelId(undefined)
    }
  })

  const state = createMemo<SelectGroupLabelState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalProps: {
      get id() {
        return id()
      },
      role: 'presentation',
    },
  })
}
