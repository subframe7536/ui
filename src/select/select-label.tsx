import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'
import { createId } from '../shared/utils'

import { useSelectContext } from './select-context'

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
