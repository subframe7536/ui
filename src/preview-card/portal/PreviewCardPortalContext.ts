import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

const [PreviewCardPortalProvider, , useOptionalPreviewCardPortalContext] =
  createContextProvider<Accessor<boolean>>('PreviewCardPortal')

export { PreviewCardPortalProvider }

export function usePreviewCardPortalContext(): Accessor<boolean> {
  const ctx = useOptionalPreviewCardPortalContext()
  if (!ctx) {
    throw new Error('Base UI: <PreviewCard.Portal> is missing.')
  }
  return ctx
}
