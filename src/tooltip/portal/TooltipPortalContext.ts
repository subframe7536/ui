import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

const [TooltipPortalProvider, , useOptionalTooltipPortalContext] =
  createContextProvider<Accessor<boolean>>('TooltipPortal')

export { TooltipPortalProvider }

export function useTooltipPortalContext(): Accessor<boolean> {
  const ctx = useOptionalTooltipPortalContext()
  if (!ctx) {
    throw new Error('Base UI: <Tooltip.Portal> is missing.')
  }
  return ctx
}
