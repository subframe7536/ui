import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface DialogPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [DialogPortalProvider, , useOptionalDialogPortalContext] =
  createContextProvider<DialogPortalContextValue>('DialogPortal')

export { DialogPortalProvider, useOptionalDialogPortalContext }

export function useDialogPortalContext(): DialogPortalContextValue {
  const ctx = useOptionalDialogPortalContext()
  if (!ctx) {
    throw new Error('Base UI: <Dialog.Portal> is missing.')
  }
  return ctx
}
