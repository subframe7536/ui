import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'

import { useOptionalSelectGroupContext } from '../root/SelectRootContext'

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

export namespace SelectGroupLabel {
  export type Props = SelectGroupLabelProps
  export type State = SelectGroupLabelState
}
