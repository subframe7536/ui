import type { JSX } from '@solidjs/web'
import { createMemo } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

import { useSelectContext } from './select-context'

export interface SelectIconState extends Record<string, unknown> {
  open: boolean
}

export interface SelectIconProps extends BaseUIComponentProps<'span', SelectIconState> {}

export function SelectIcon(props: SelectIconProps): JSX.Element {
  const ctx = useSelectContext()

  const state = createMemo<SelectIconState>(() => ({
    open: ctx.open(),
  }))

  return renderBaseUIElement({
    defaultTag: 'span',
    userProps: props,
    state,
    dataAttrs: {
      get 'data-popup-open'() {
        return ctx.open() ? '' : undefined
      },
    },
    internalProps: {
      'aria-hidden': 'true',
      get children() {
        return props.children ?? '▼'
      },
    },
  })
}
