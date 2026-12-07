import { createContextProvider } from '../../internals/create-context-provider'

const [ComboboxRowContextProvider, useRawComboboxRowContext] =
  createContextProvider<boolean>('ComboboxRow')

export { ComboboxRowContextProvider }

export function useComboboxRowContext(): boolean {
  return Boolean(useRawComboboxRowContext(true))
}
