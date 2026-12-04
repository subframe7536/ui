import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxGroupContextValue {
  labelId: () => string | undefined
  setLabelId: (id: string | undefined) => void
}

export const [
  ComboboxGroupContextProvider,
  useComboboxGroupContext,
  useOptionalComboboxGroupContext,
] = createContextProvider<ComboboxGroupContextValue>('ComboboxGroup')
