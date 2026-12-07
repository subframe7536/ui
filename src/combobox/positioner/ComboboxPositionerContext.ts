import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface ComboboxPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
}

export const [ComboboxPositionerContextProvider, useComboboxPositionerContext] =
  createContextProvider<ComboboxPositionerContextValue>('ComboboxPositioner')
