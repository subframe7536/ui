import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface ComboboxPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
}

export const [
  ComboboxPositionerContextProvider,
  useComboboxPositionerContextRequired,
  useOptionalComboboxPositionerContext,
] = createContextProvider<ComboboxPositionerContextValue>('ComboboxPositioner')

export function useComboboxPositionerContext(optional?: false): ComboboxPositionerContextValue
export function useComboboxPositionerContext(
  optional: true,
): ComboboxPositionerContextValue | undefined
export function useComboboxPositionerContext(
  optional = false,
): ComboboxPositionerContextValue | undefined {
  if (optional) {
    return useOptionalComboboxPositionerContext()
  }
  return useComboboxPositionerContextRequired()
}
