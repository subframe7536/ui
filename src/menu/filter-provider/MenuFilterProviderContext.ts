import { createContextProvider } from '../../internals/create-context-provider'

import type { MenuFilterProviderOptions } from './MenuFilterProviderOptions'

export interface MenuFilterProviderContextValue {
  options: () => MenuFilterProviderOptions
}

const [MenuFilterProviderContextProvider, useMenuFilterProviderContext] =
  createContextProvider<MenuFilterProviderContextValue | null>('MenuFilterProvider', {
    missingMessage: 'Base UI: MenuFilterProviderContext is missing.',
  })

export { MenuFilterProviderContextProvider, useMenuFilterProviderContext }

export const useOptionalMenuFilterProviderContext = () => useMenuFilterProviderContext(true)
