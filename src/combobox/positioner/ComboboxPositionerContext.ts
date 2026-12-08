import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { FloatingArrowData } from '../../internals/overlay/floating'
import type { Align, Side } from '../../internals/types'

export interface ComboboxPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
  setArrowElement: Setter<HTMLElement | undefined>
  arrowData: Accessor<FloatingArrowData | undefined>
}

export const [ComboboxPositionerContextProvider, useComboboxPositionerContext] =
  createContextProvider<ComboboxPositionerContextValue>('ComboboxPositioner')
