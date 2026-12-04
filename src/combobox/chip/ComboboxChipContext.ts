import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxChipContextValue {
  index: Accessor<number>
}

export const [ComboboxChipContextProvider, useComboboxChipContext, useOptionalComboboxChipContext] =
  createContextProvider<ComboboxChipContextValue>('ComboboxChip')
