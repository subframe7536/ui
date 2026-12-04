import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack, Show } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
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

  const rest = omit(props, 'render', 'items', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxGroupState) => JSX.Element)(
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

  const renderGroup = () => (
    <ComboboxGroupContextProvider value={{ labelId, setLabelId }}>
      <Render
        role="group"
        aria-labelledby={labelId()}
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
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
