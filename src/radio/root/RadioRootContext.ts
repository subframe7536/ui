import { createContextProvider } from '../../internals/create-context-provider'

import type { RadioRootState } from './RadioRoot'

export type RadioRootContextValue = RadioRootState

export const [RadioRootContextProvider, useRadioRootContext] =
  createContextProvider<RadioRootContextValue>('RadioRoot', {
    missingMessage:
      '@subf/ui: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.',
  })

export const RadioRootContext = RadioRootContextProvider
