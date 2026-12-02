import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectLabelState extends Record<string, unknown> {
  disabled: boolean
}

export interface SelectLabelProps extends BaseUIComponentProps<'div', SelectLabelState> {}

export function SelectLabel(props: SelectLabelProps): JSX.Element {
  const ctx = useSelectContext()
  const id = createId(() => props.id, 'select-label')

  createEffect(id, (resolvedId) => {
    ctx.setLabelId(resolvedId)
    return () => {
      ctx.setLabelId(undefined)
    }
  })

  const state = createMemo<SelectLabelState>(() => ({
    disabled: ctx.disabled(),
  }))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    dataAttrs: {
      get 'data-disabled'() {
        return ctx.disabled() ? '' : undefined
      },
    },
    internalProps: {
      get id() {
        return id()
      },
      onClick() {
        ctx.triggerElement()?.focus()
      },
    },
  })
}

export namespace SelectLabel {
  export type Props = SelectLabelProps
  export type State = SelectLabelState
}
