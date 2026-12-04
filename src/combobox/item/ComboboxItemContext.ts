import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ComboboxItemContextValue {
  selected: Accessor<boolean>
  highlighted: Accessor<boolean>
  disabled: Accessor<boolean>
}

export const [ComboboxItemContextProvider, useComboboxItemContext, useOptionalComboboxItemContext] =
  createContextProvider<ComboboxItemContextValue>('ComboboxItem')
