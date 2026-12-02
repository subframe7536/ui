import type { JSX } from '@solidjs/web'
import { createMemo } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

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

export namespace SelectIcon {
  export type Props = SelectIconProps
  export type State = SelectIconState
}
