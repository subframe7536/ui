import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

const [ComboboxPortalContextProvider, useRawComboboxPortalContext] =
  createContextProvider<Accessor<boolean>>('ComboboxPortal')

export { ComboboxPortalContextProvider }

export function useComboboxPortalContext(): boolean {
  return useRawComboboxPortalContext(true)?.() ?? false
}
