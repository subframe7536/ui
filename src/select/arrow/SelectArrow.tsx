import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectArrowState extends Record<string, unknown> {
  open: boolean
  side: Side
  align: Align
}

export interface SelectArrowProps extends BaseUIComponentProps<'div', SelectArrowState> {}

export function SelectArrow(props: SelectArrowProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    ctx.setArrowElement(node)
    return () => {
      ctx.setArrowElement(undefined)
    }
  })

  const state = createMemo<SelectArrowState>(() => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
  }))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalRef: setEl,
    dataAttrs: {
      get 'data-open'() {
        return ctx.open() ? '' : undefined
      },
      get 'data-closed'() {
        return ctx.open() ? undefined : ''
      },
      get 'data-side'() {
        return ctx.side()
      },
      get 'data-align'() {
        return ctx.align()
      },
    },
    internalProps: {
      'aria-hidden': 'true',
    },
  })
}

export namespace SelectArrow {
  export type Props = SelectArrowProps
  export type State = SelectArrowState
}
