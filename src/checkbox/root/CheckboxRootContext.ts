import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { CheckboxRootState } from './CheckboxRoot'

export type CheckboxRootContextValue = Accessor<CheckboxRootState>

const [CheckboxRootContextProvider, , useOptionalCheckboxRootContext] =
  createContextProvider<CheckboxRootContextValue>('CheckboxRoot')

export { CheckboxRootContextProvider }
export const CheckboxRootContext = CheckboxRootContextProvider

export function useCheckboxRootContext(): CheckboxRootContextValue {
  const context = useOptionalCheckboxRootContext()
  if (context === undefined) {
    throw new Error(
      '@subf/ui: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>.',
    )
  }
  return context
}
