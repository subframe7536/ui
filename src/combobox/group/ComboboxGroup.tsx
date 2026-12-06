import type { JSX } from '@solidjs/web'
import { createSignal, omit, Show } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { GroupCollectionContextProvider } from '../collection/GroupCollectionContext'

import { ComboboxGroupContextProvider } from './ComboboxGroupContext'

export interface ComboboxGroupState extends Record<string, unknown> {}

export interface ComboboxGroupProps extends BaseUIComponentProps<'div', ComboboxGroupState> {
  /**
   * The items belonging to this group (when rendering grouped collections).
   */
  items?: ReadonlyArray<any> | undefined
}

/**
 * Groups related combobox items with the corresponding label.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxGroup(props: ComboboxGroupProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const rest = omit(props, 'items')

  const renderGroup = () => (
    <ComboboxGroupContextProvider value={{ labelId, setLabelId }}>
      <Render defaultTag="div" role="group" aria-labelledby={labelId()} {...rest} />
    </ComboboxGroupContextProvider>
  )

  return (
    <Show when={props.items !== undefined} fallback={renderGroup()}>
      <GroupCollectionContextProvider value={{ items: () => props.items ?? [] }}>
        {renderGroup()}
      </GroupCollectionContextProvider>
    </Show>
  )
}

export namespace ComboboxGroup {
  export type State = ComboboxGroupState
  export type Props = ComboboxGroupProps
}
