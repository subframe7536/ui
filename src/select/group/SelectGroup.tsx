import type { JSX } from '@solidjs/web'
import { createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'

import { SelectGroupProvider } from '../root/SelectRootContext'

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

export namespace SelectGroup {
  export type Props = SelectGroupProps
  export type State = SelectGroupState
}
