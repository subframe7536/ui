import type { JSX } from '@solidjs/web'
import { createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

import { SelectGroupProvider } from './select-context'

export interface SelectGroupState extends Record<string, unknown> {}

export interface SelectGroupProps extends BaseUIComponentProps<'div', SelectGroupState> {}

export function SelectGroup(props: SelectGroupProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const state = createMemo<SelectGroupState>(() => ({}))

  return (
    <SelectGroupProvider value={{ labelId, setLabelId }}>
      {renderBaseUIElement({
        defaultTag: 'div',
        userProps: props,
        state,
        internalProps: {
          role: 'group',
          get 'aria-labelledby'() {
            return props['aria-labelledby'] ?? labelId()
          },
        },
      })}
    </SelectGroupProvider>
  )
}
