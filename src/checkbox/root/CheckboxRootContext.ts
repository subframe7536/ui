import { createContextProvider } from '../../internals/create-context-provider'

import type { CheckboxRootState } from './CheckboxRoot'

export type CheckboxRootContextValue = CheckboxRootState

export const [CheckboxRootContextProvider, useCheckboxRootContext] =
  createContextProvider<CheckboxRootContextValue>('CheckboxRoot')
