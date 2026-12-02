import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

import { useSelectItemContext } from './select-context'

export interface SelectItemTextState extends Record<string, unknown> {}

export interface SelectItemTextProps extends BaseUIComponentProps<'div', SelectItemTextState> {}

export function SelectItemText(props: SelectItemTextProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    const text = node.textContent?.trim() ?? ''
    if (text) {
      itemCtx.setTextLabel(text)
    }
  })

  const state = createMemo<SelectItemTextState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalRef: setEl,
  })
}
