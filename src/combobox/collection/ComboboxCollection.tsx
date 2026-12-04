import type { JSX } from '@solidjs/web'
import { For, untrack } from 'solid-js'

import { useComboboxDerivedItemsContext } from '../root/ComboboxRootContext'

import { useGroupCollectionContext } from './GroupCollectionContext'

export interface ComboboxCollectionState {}

export interface ComboboxCollectionProps {
  children: (item: any, index: number) => JSX.Element
}

/**
 * Renders filtered list items.
 * Doesn't render its own HTML element.
 *
 * If rendering a flat list, pass a function child to the `List` component instead, which implicitly wraps it.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxCollection(props: ComboboxCollectionProps): JSX.Element {
  const derived = useComboboxDerivedItemsContext()
  const groupCtx = useGroupCollectionContext()

  const itemsToRender = () => (groupCtx ? groupCtx.items() : derived.filteredItems())

  return <For each={itemsToRender()}>{(item, index) => props.children(item, untrack(index))}</For>
}

export namespace ComboboxCollection {
  export type State = ComboboxCollectionState
  export type Props = ComboboxCollectionProps
}
