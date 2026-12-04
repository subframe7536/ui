import { createContextProvider } from '../../internals/create-context-provider'

import type { MenuFilterProviderOptions } from './MenuFilterProviderOptions'

export interface MenuFilterProviderContextValue {
  options: () => MenuFilterProviderOptions
}

const [
  MenuFilterProviderContextProvider,
  useMenuFilterProviderContext,
  useOptionalMenuFilterProviderContext,
] = createContextProvider<MenuFilterProviderContextValue | null>(
  'Base UI: MenuFilterProviderContext is missing.',
)

export {
  MenuFilterProviderContextProvider,
  useMenuFilterProviderContext,
  useOptionalMenuFilterProviderContext,
}
