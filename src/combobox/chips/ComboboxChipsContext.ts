import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxChipsContextValue {
  chipsRef: { current: Array<HTMLElement | null> }
  registerChip: (el: HTMLElement) => () => void
  getChipIndex: (el: HTMLElement) => number
}

const [ComboboxChipsContextProvider, useRawComboboxChipsContext] =
  createContextProvider<ComboboxChipsContextValue>('ComboboxChips')

export { ComboboxChipsContextProvider }

export function useComboboxChipsContext(): ComboboxChipsContextValue | undefined {
  return useRawComboboxChipsContext(true)
}
