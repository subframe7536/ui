import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, Show, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxEmptyState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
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
