import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { RadioRootState } from './RadioRoot'

export type RadioRootContextValue = Accessor<RadioRootState>

const [RadioRootContextProvider, , useOptionalRadioRootContext] =
  createContextProvider<RadioRootContextValue>('RadioRoot')

export { RadioRootContextProvider }
export const RadioRootContext = RadioRootContextProvider

export function useRadioRootContext(): RadioRootContextValue {
  const context = useOptionalRadioRootContext()
  if (context === undefined) {
    throw new Error(
      '@subf/ui: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.',
    )
  }
  return context
}
