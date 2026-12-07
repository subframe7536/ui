import { createContextProvider } from '../../internals/create-context-provider'

import type { CheckboxRootState } from './CheckboxRoot'

export type CheckboxRootContextValue = CheckboxRootState

export const [CheckboxRootContextProvider, useCheckboxRootContext] =
  createContextProvider<CheckboxRootContextValue>('CheckboxRoot', {
    missingMessage:
      '@subf/ui: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>.',
  })

export const CheckboxRootContext = CheckboxRootContextProvider
