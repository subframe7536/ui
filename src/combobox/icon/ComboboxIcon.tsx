import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

export interface ComboboxIconState extends Record<string, unknown> {}

export interface ComboboxIconProps extends BaseUIComponentProps<'span', ComboboxIconState> {}

/**
 * An icon that indicates that the trigger button opens a popup.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxIcon(props: ComboboxIconProps): JSX.Element {
  const rest = omit(props, 'render', 'class', 'style', 'children')

  return (
    <Render
      defaultTag="span"
      render={props.render}
      aria-hidden="true"
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    >
      {props.children ?? '▼'}
    </Render>
  )
}

export namespace ComboboxIcon {
  export type State = ComboboxIconState
  export type Props = ComboboxIconProps
}
