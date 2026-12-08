import { createContextProvider } from '../../internals/create-context-provider'

import type { MenuFilterProviderOptions } from './MenuFilterProviderOptions'

export interface MenuFilterProviderContextValue {
  options: (() => MenuFilterProviderOptions) | null
}

export const [MenuFilterProviderContextProvider, useMenuFilterProviderContext] =
  createContextProvider<MenuFilterProviderContextValue>('MenuFilterProvider')

export const useOptionalMenuFilterProviderContext = () => useMenuFilterProviderContext(true)
