import type { ReferenceElement } from '@floating-ui/dom'
import type { JSX } from '@solidjs/web'
import { createSignal } from 'solid-js'

import { createId } from '../../internals/utils'

import { MenuRoot } from '../../menu/root/MenuRoot'
import type {
  MenuRootActions,
  MenuRootChangeEventDetails,
  MenuRootChangeEventReason,
  MenuRootProps,
} from '../../menu/root/MenuRoot'
import { MenuRootProvider } from '../../menu/root/MenuRootContext'
import { ContextMenuRootProvider } from './ContextMenuRootContext'
import type { ContextMenuRootContextValue } from './ContextMenuRootContext'

export interface ContextMenuRootState {}

export type ContextMenuRootActions = MenuRootActions
export type ContextMenuRootChangeEventReason = MenuRootChangeEventReason
export type ContextMenuRootChangeEventDetails = MenuRootChangeEventDetails

export interface ContextMenuRootProps extends Omit<
  MenuRootProps,
  | 'handle'
  | 'triggerId'
  | 'defaultTriggerId'
  | 'modal'
  | 'closeParentOnEsc'
  | 'onOpenChange'
  | 'actionsRef'
  | 'children'
> {
  /**
   * Event handler called when the menu is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: ContextMenuRootChangeEventDetails) => void)
    | undefined
  /**
   * A callback ref to imperative actions.
   * - `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes.
   * - `close`: Closes the menu imperatively when called.
   */
  actionsRef?: ((actions: ContextMenuRootActions) => void) | undefined
  /**
   * @ignore
   * @deprecated This prop has no effect on Context Menu.
   */
  closeParentOnEsc?: MenuRootProps['closeParentOnEsc'] | undefined
  children?: JSX.Element
}

function createVirtualAnchor(x: number, y: number, size = 0): ReferenceElement {
  return {
    getBoundingClientRect() {
      return {
        x,
        y,
        top: y,
        left: x,
        right: x + size,
        bottom: y + size,
        width: size,
        height: size,
        toJSON() {
          return this
        },
      } as DOMRect
    },
  }
}

/**
 * A component that creates a context menu activated by right clicking or long pressing.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
 */
export function ContextMenuRoot(props: ContextMenuRootProps): JSX.Element {
  const [anchor, setAnchor] = createSignal<ReferenceElement>(createVirtualAnchor(0, 0))
  const rootId = createId(undefined, 'context-menu-root')

  const contextValue: ContextMenuRootContextValue = {
    anchor,
    setAnchor,
    actionsRef: { current: undefined },
    backdropRef: { current: undefined },
    positionerRef: { current: undefined },
    allowMouseUpTrigger: { current: true },
    initialCursorPoint: { current: null },
    rootId,
  }

  return (
    <ContextMenuRootProvider value={contextValue}>
      <MenuRootProvider value={undefined as never}>
        <MenuRoot {...props} />
      </MenuRootProvider>
    </ContextMenuRootProvider>
  )
}

export namespace ContextMenuRoot {
  export type State = ContextMenuRootState
  export type Props = ContextMenuRootProps
  export type Actions = ContextMenuRootActions
  export type ChangeEventReason = ContextMenuRootChangeEventReason
  export type ChangeEventDetails = ContextMenuRootChangeEventDetails
}
