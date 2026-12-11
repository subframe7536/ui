import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface TooltipPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [TooltipPortalProvider, useTooltipPortalContext] =
  createContextProvider<TooltipPortalContextValue>('TooltipPortal')

export { TooltipPortalProvider, useTooltipPortalContext }
