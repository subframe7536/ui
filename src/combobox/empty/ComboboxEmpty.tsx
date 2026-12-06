import type { JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useComboboxDerivedItemsContext } from '../root/ComboboxRootContext'

export interface ComboboxEmptyState extends Record<string, unknown> {}

export interface ComboboxEmptyProps extends BaseUIComponentProps<'div', ComboboxEmptyState> {}

/**
 * Renders its children only when the list is empty.
 * Requires the `items` prop on the root component.
 * Announces changes politely to screen readers.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxEmpty(props: ComboboxEmptyProps): JSX.Element {
  const derived = useComboboxDerivedItemsContext()

  const rest = omit(props, 'render', 'children', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    >
      <Show when={derived.filteredItems().length === 0}>{props.children}</Show>
    </Render>
  )
}

export namespace ComboboxEmpty {
  export type State = ComboboxEmptyState
  export type Props = ComboboxEmptyProps
}
