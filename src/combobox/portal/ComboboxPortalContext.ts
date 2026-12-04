import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export const [
  ComboboxPortalContextProvider,
  useComboboxPortalContextRequired,
  useOptionalComboboxPortalContext,
] = createContextProvider<Accessor<boolean>>('ComboboxPortal')

export function useComboboxPortalContext(): boolean {
  const ctx = useOptionalComboboxPortalContext()
  return ctx ? ctx() : false
}
