import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'

export interface ToggleGroupContextValue {
  value: Accessor<ReadonlyArray<any>>
  setGroupValue: (newValue: string, nextPressed: boolean, eventDetails: any) => void
  disabled: Accessor<boolean>
  activeElement?: Accessor<HTMLElement | null>
}

export const [ToggleGroupContextProvider, useToggleGroupContext] =
  createContextProvider<ToggleGroupContextValue>('ToggleGroup')

export const useOptionalToggleGroupContext = () => useToggleGroupContext(true)
