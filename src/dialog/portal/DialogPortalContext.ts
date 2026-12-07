import { createContextProvider } from '../../internals/create-context-provider'

export const [DialogPortalProvider, useDialogPortalContext] = createContextProvider<boolean>(
  'DialogPortal',
  {
    missingMessage: 'Base UI: <Dialog.Portal> is missing.',
  },
)
