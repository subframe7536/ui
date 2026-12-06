import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps, Orientation } from '../../internals/types'

export interface ComboboxSeparatorState extends Record<string, unknown> {
  /**
   * The orientation of the separator.
   */
  orientation: Orientation
}

export interface ComboboxSeparatorProps extends BaseUIComponentProps<
  'div',
  ComboboxSeparatorState
> {
  /**
   * The orientation of the separator.
   * @default 'horizontal'
   */
  orientation?: Orientation | undefined
}

/**
 * A visual separator between items or groups.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxSeparator(props: ComboboxSeparatorProps): JSX.Element {
  const orientation = (): Orientation => props.orientation ?? 'horizontal'

  const state: ComboboxSeparatorState = {
    get orientation() {
      return orientation()
    },
  }

  const rest = omit(props, 'orientation')

  return (
    <Render
      defaultTag="div"
      state={state}
      role="separator"
      aria-orientation={orientation()}
      data-orientation={orientation()}
      {...rest}
    />
  )
}

export namespace ComboboxSeparator {
  export type State = ComboboxSeparatorState
  export type Props = ComboboxSeparatorProps
}
