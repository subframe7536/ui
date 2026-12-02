import type { JSX } from '@solidjs/web'
import { createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

export interface SelectSeparatorState extends Record<string, unknown> {}

export interface SelectSeparatorProps extends BaseUIComponentProps<'div', SelectSeparatorState> {}

export function SelectSeparator(props: SelectSeparatorProps): JSX.Element {
  const state = createMemo<SelectSeparatorState>(() => ({}))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalProps: {
      role: 'separator',
    },
  })
}
