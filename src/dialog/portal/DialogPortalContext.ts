import { createContextProvider } from '../../internals/create-context-provider'

const [DialogPortalProvider, , useOptionalDialogPortalContext] =
  createContextProvider<boolean>('DialogPortal')

export { DialogPortalProvider, useOptionalDialogPortalContext }

export function useDialogPortalContext(): boolean {
  const ctx = useOptionalDialogPortalContext()
  if (!ctx) {
    throw new Error('Base UI: <Dialog.Portal> is missing.')
  }
  return ctx
}
