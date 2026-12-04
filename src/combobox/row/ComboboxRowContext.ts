import { createContextProvider } from '../../internals/create-context-provider'

export const [ComboboxRowContextProvider, , useOptionalComboboxRowContext] =
  createContextProvider<boolean>('ComboboxRow')

export function useComboboxRowContext(): boolean {
  return Boolean(useOptionalComboboxRowContext())
}
