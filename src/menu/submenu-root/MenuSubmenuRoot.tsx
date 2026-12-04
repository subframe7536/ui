import type { JSX } from '@solidjs/web'

import { MenuRootInternal } from '../root/MenuRoot'
import type {
  MenuRootChangeEventDetails,
  MenuRootChangeEventReason,
  MenuRootProps,
} from '../root/MenuRoot'

import { MenuSubmenuRootProvider } from './MenuSubmenuRootContext'

export interface MenuSubmenuRootState {}

export type MenuSubmenuRootChangeEventReason = MenuRootChangeEventReason
export type MenuSubmenuRootChangeEventDetails = MenuRootChangeEventDetails

export interface MenuSubmenuRootProps extends Omit<
  MenuRootProps,
  'modal' | 'onOpenChange' | 'handle' | 'triggerId' | 'defaultTriggerId' | 'children'
> {
  /**
   * Event handler called when the menu is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: MenuSubmenuRootChangeEventDetails) => void)
    | undefined
  /**
   * When in a submenu, determines whether pressing the Escape key
   * closes the entire menu, or only the current child menu.
   * @default false
   */
  closeParentOnEsc?: boolean | undefined
  /**
   * The content of the submenu.
   */
  children?: JSX.Element
}

/**
 * Groups all parts of a submenu.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuSubmenuRoot(props: MenuSubmenuRootProps): JSX.Element {
  return (
    <MenuSubmenuRootProvider value={{ isSubmenu: true }}>
      <MenuRootInternal {...props} isSubmenu />
    </MenuSubmenuRootProvider>
  )
}

export namespace MenuSubmenuRoot {
  export type Props = MenuSubmenuRootProps
  export type State = MenuSubmenuRootState
  export type ChangeEventReason = MenuSubmenuRootChangeEventReason
  export type ChangeEventDetails = MenuSubmenuRootChangeEventDetails
}
