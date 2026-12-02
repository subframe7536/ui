import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, onCleanup } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

import { useSelectContext } from './select-context'

export interface SelectListState extends Record<string, unknown> {}

export interface SelectListProps extends BaseUIComponentProps<'div', SelectListState> {}

export function SelectList(props: SelectListProps): JSX.Element {
  const ctx = useSelectContext()

  ctx.setHasExplicitList(true)
  onCleanup(() => {
    ctx.setHasExplicitList(false)
  })

  createEffect(
    () => props.id,
    (id) => {
      if (id) {
        ctx.setListId(id)
      }
    },
  )

  const state = createMemo<SelectListState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalProps: {
      get id() {
        return props.id ?? ctx.listId()
      },
      role: 'listbox',
      get 'aria-multiselectable'() {
        return ctx.multiple() ? 'true' : undefined
      },
      get 'aria-readonly'() {
        return ctx.readOnly() ? 'true' : undefined
      },
      get 'aria-labelledby'() {
        return props['aria-labelledby'] ?? ctx.labelId()
      },
    },
  })
}
