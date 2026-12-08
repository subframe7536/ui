import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxChipsContextValue {
  getChips: () => ReadonlyArray<HTMLElement | null>
  registerChip: (el: HTMLElement) => () => void
  getChipIndex: (el: HTMLElement) => number
}

export const [ComboboxChipsContextProvider, useComboboxChipsContext] =
  createContextProvider<ComboboxChipsContextValue>('ComboboxChips', { optional: true })
