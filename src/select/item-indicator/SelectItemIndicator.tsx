import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectItemContext } from '../root/SelectRootContext'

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

export namespace SelectItemIndicator {
  export type Props = SelectItemIndicatorProps
  export type State = SelectItemIndicatorState
}
