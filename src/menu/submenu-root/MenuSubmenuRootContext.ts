import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuSubmenuRootContextValue {
  isSubmenu: true
}

const [MenuSubmenuRootProvider, useMenuSubmenuRootContext, useOptionalMenuSubmenuRootContext] =
  createContextProvider<MenuSubmenuRootContextValue>(
    'Base UI: MenuSubmenuRootContext is missing. Submenu parts must be placed within <Menu.SubmenuRoot>.',
  )

export { MenuSubmenuRootProvider, useMenuSubmenuRootContext, useOptionalMenuSubmenuRootContext }
