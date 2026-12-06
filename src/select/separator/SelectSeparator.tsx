import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps, Orientation } from '../../internals/types'

export interface SelectSeparatorState extends Record<string, unknown> {
  /**
   * The orientation of the separator.
   */
  orientation: Orientation
}

export interface SelectSeparatorProps extends BaseUIComponentProps<'div', SelectSeparatorState> {
  /**
   * The orientation of the separator.
   * @default 'horizontal'
   */
  orientation?: Orientation | undefined
}

/**
 * A separator element accessible to screen readers.
 * Renders a `<div>` element.
 */
export function SelectSeparator(props: SelectSeparatorProps): JSX.Element {
  const orientation = (): Orientation => props.orientation ?? 'horizontal'
  const state: SelectSeparatorState = {
    get orientation() {
      return orientation()
    },
  }
  const rest = omit(props, 'render', 'orientation', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      role="separator"
      aria-orientation={orientation()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace SelectSeparator {
  export type Props = SelectSeparatorProps
  export type State = SelectSeparatorState
}
