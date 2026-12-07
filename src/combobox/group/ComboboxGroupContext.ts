import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxGroupContextValue {
  labelId: () => string | undefined
  setLabelId: (id: string | undefined) => void
  items?: Accessor<ReadonlyArray<any> | undefined>
}

export const [ComboboxGroupContextProvider, useComboboxGroupContext] =
  createContextProvider<ComboboxGroupContextValue>('ComboboxGroup')

export const useOptionalComboboxGroupContext = () => useComboboxGroupContext(true)
