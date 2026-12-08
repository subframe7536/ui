import { createContextProvider } from '../../internals/create-context-provider'

import type { RadioRootState } from './RadioRoot'

export type RadioRootContextValue = RadioRootState

export const [RadioRootContextProvider, useRadioRootContext] =
  createContextProvider<RadioRootContextValue>('RadioRoot')
