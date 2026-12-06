import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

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
  return (
    <ComboboxRowContextProvider value={true}>
      <Render defaultTag="div" role="row" {...props} />
    </ComboboxRowContextProvider>
  )
}

export namespace ComboboxRow {
  export type State = ComboboxRowState
  export type Props = ComboboxRowProps
}
