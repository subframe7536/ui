import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface PreviewCardPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [PreviewCardPortalProvider, usePreviewCardPortalContext] =
  createContextProvider<PreviewCardPortalContextValue>('PreviewCardPortal')

export { PreviewCardPortalProvider, usePreviewCardPortalContext }
