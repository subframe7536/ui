import { createContextProvider } from '../../internals/create-context-provider'

export interface DialogPortalContextValue {
  readonly keepMounted: boolean
}

export const [DialogPortalProvider, useDialogPortalContext] =
  createContextProvider<DialogPortalContextValue>('DialogPortal')
