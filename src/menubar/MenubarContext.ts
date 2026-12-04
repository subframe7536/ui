import type { Accessor } from 'solid-js'

import { createContextProvider } from '../internals/create-context-provider'

import type { MenuRootChangeEventReason, MenuRootOrientation } from '../menu/root/MenuRootContext'

export interface MenubarTriggerEntry {
  id: string
  menuKey: object
  element: Accessor<HTMLElement | undefined>
  disabled: Accessor<boolean>
  openMenu: (reason: MenuRootChangeEventReason, event?: Event) => void
  closeMenu: (reason: MenuRootChangeEventReason, event?: Event) => void
}

export interface MenubarContextValue {
  modal: Accessor<boolean>
  disabled: Accessor<boolean>
  orientation: Accessor<MenuRootOrientation>
  loopFocus: Accessor<boolean>
  contentElement: Accessor<HTMLElement | undefined>
  setContentElement: (element: HTMLElement | undefined) => void
  hasSubmenuOpen: Accessor<boolean>
  setHasSubmenuOpen: (open: boolean) => void
  rootId: Accessor<string>
  allowMouseUpTrigger: { current: boolean }
  registerTrigger: (entry: MenubarTriggerEntry) => () => void
  navigateTriggers: (
    fromElement: HTMLElement | undefined,
    direction: 'next' | 'prev' | 'first' | 'last',
    openNext: boolean,
    event?: Event,
  ) => void
  onSubmenuOpenChange: (
    menuKey: object,
    open: boolean,
    reason: MenuRootChangeEventReason,
    event?: Event,
  ) => void
  closeOtherMenus: (exceptMenuKey: object, reason: MenuRootChangeEventReason, event?: Event) => void
}

const [MenubarProvider, useMenubarContext, useOptionalMenubarContext] =
  createContextProvider<MenubarContextValue>(
    'Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.',
  )

export { MenubarProvider, useMenubarContext, useOptionalMenubarContext }
