import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxRowContextValue {
  readonly insideRow: boolean
}

export const [ComboboxRowProvider, useComboboxRowContext] =
  createContextProvider<ComboboxRowContextValue>('ComboboxRow', { optional: true })
