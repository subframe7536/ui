import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import type { BaseUIComponentProps } from '../shared/types'

import { useSelectItemContext } from './select-context'

export interface SelectItemIndicatorState extends Record<string, unknown> {
  selected: boolean
}

export interface SelectItemIndicatorProps
  extends BaseUIComponentProps<'span', SelectItemIndicatorState> {
  keepMounted?: boolean | undefined
}

export function SelectItemIndicator(props: SelectItemIndicatorProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const shouldRender = () => Boolean(props.keepMounted) || itemCtx.selected()

  const state = createMemo<SelectItemIndicatorState>(() => ({
    selected: itemCtx.selected(),
  }))

  const userProps = omit(props, 'keepMounted')

  return (
    <Show when={shouldRender()}>
      {renderBaseUIElement({
        defaultTag: 'span',
        userProps,
        state,
        dataAttrs: {
          get 'data-selected'() {
            return itemCtx.selected() ? '' : undefined
          },
        },
        internalProps: {
          'aria-hidden': 'true',
          get children() {
            return props.children ?? '✓'
          },
        },
      })}
    </Show>
  )
}
