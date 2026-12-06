import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { ComboboxRowContextProvider } from './ComboboxRowContext'

export interface ComboboxRowState extends Record<string, unknown> {}

export interface ComboboxRowProps extends BaseUIComponentProps<'div', ComboboxRowState> {}

/**
 * Displays a single row of items in a grid list.
 * Enable `grid` on the root component to turn the listbox into a grid.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxRow(props: ComboboxRowProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')

  return (
    <ComboboxRowContextProvider value={true}>
      <Render
        defaultTag="div"
        render={props.render}
        role="row"
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </ComboboxRowContextProvider>
  )
}

export namespace ComboboxRow {
  export type State = ComboboxRowState
  export type Props = ComboboxRowProps
}
