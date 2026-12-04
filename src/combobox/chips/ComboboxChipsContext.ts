import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxChipsContextValue {
  chipsRef: { current: Array<HTMLElement | null> }
  registerChip: (el: HTMLElement) => () => void
  getChipIndex: (el: HTMLElement) => number
}

export const [
  ComboboxChipsContextProvider,
  useComboboxChipsContextRequired,
  useOptionalComboboxChipsContext,
] = createContextProvider<ComboboxChipsContextValue>('ComboboxChips')

export function useComboboxChipsContext(): ComboboxChipsContextValue | undefined {
  return useOptionalComboboxChipsContext()
}
