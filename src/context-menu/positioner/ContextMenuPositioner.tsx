import type { JSX } from '@solidjs/web'

import { MenuPositioner } from '../../menu/positioner/MenuPositioner'
import type { MenuPositionerProps, MenuPositionerState } from '../../menu/positioner/MenuPositioner'

export interface ContextMenuPositionerState extends MenuPositionerState {}

export interface ContextMenuPositionerProps extends MenuPositionerProps {}

/**
 * Positions the context menu popup against the pointer or a custom anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
 */
export function ContextMenuPositioner(props: ContextMenuPositionerProps): JSX.Element {
  return <MenuPositioner {...props} />
}

export namespace ContextMenuPositioner {
  export type Props = ContextMenuPositionerProps
  export type State = ContextMenuPositionerState
}
