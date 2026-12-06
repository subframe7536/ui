import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export interface ComboboxStatusState extends Record<string, unknown> {}

export interface ComboboxStatusProps extends BaseUIComponentProps<'div', ComboboxStatusState> {}

/**
 * Displays a status message whose content changes are announced politely to screen readers.
 * Useful for conveying the status of an asynchronously loaded list.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxStatus(props: ComboboxStatusProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style')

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
    />
  )
}

export namespace ComboboxStatus {
  export type State = ComboboxStatusState
  export type Props = ComboboxStatusProps
}
