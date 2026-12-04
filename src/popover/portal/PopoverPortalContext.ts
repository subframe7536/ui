import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface PopoverPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [PopoverPortalProvider, usePopoverPortalContext, useOptionalPopoverPortalContext] =
  createContextProvider<PopoverPortalContextValue>('PopoverPortal')

export { PopoverPortalProvider, useOptionalPopoverPortalContext, usePopoverPortalContext }
