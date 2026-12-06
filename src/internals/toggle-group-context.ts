import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'
import type { Orientation } from './types'

export interface ToggleGroupContextValue {
  value: Accessor<ReadonlyArray<any>>
  setGroupValue: (newValue: string, nextPressed: boolean, eventDetails: any) => void
  disabled: Accessor<boolean>
  loopFocus: Accessor<boolean>
  orientation: Accessor<Orientation>
  activeElement?: Accessor<HTMLElement | null>
}

export const [ToggleGroupContextProvider, useToggleGroupContext, useOptionalToggleGroupContext] =
  createContextProvider<ToggleGroupContextValue>('ToggleGroup')
