import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import type { Orientation } from '../../internals/types'
import { Separator } from '../../separator'
import type { SeparatorState } from '../../separator'
import { useToolbarRootContext } from '../root/ToolbarRootContext'

export interface ToolbarSeparatorState extends SeparatorState {}

export interface ToolbarSeparatorProps extends Separator.Props {
  /**
   * The orientation of the separator. Defaults to the opposite of the toolbar's
   * orientation, so a horizontal toolbar renders vertical separators.
   */
  orientation?: Orientation | undefined
}

/**
 * A separator element accessible to screen readers.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarSeparator(props: ToolbarSeparatorProps): JSX.Element {
  const context = useToolbarRootContext()

  const orientation = (): Orientation =>
    props.orientation ?? (context.orientation() === 'vertical' ? 'horizontal' : 'vertical')

  const rest = omit(props, 'orientation')

  return <Separator orientation={orientation()} {...rest} />
}

export namespace ToolbarSeparator {
  export type State = ToolbarSeparatorState
  export type Props = ToolbarSeparatorProps
}
