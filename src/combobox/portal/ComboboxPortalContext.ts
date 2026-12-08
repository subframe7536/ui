import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxPortalContextValue {
  readonly keepMounted: boolean
}

export const [ComboboxPortalProvider, useComboboxPortalContext] =
  createContextProvider<ComboboxPortalContextValue>('ComboboxPortal', {
    defaultValue: { keepMounted: false },
  })
