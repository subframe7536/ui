import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../internals/render'
import type { BaseUIComponentProps, Orientation } from '../internals/types'

export interface SeparatorState extends Record<string, unknown> {
  /**
   * The orientation of the separator.
   */
  orientation: Orientation
}

export interface SeparatorProps extends BaseUIComponentProps<'div', SeparatorState> {
  /**
   * The orientation of the separator.
   * @default 'horizontal'
   */
  orientation?: Orientation | undefined
}

/**
 * A separator element accessible to screen readers.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Separator](https://base-ui.com/react/components/separator)
 */
export function Separator(props: SeparatorProps): JSX.Element {
  const orientation = (): Orientation => props.orientation ?? 'horizontal'
  const state: SeparatorState = {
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
      data-orientation={orientation()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace Separator {
  export type Props = SeparatorProps
  export type State = SeparatorState
}
