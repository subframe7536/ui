import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { EventWithOptionalKeyState, IncrementValueParameters } from '../utils/types'

import type { NumberFieldRoot, NumberFieldRootState } from './NumberFieldRoot'

export type InputMode = 'numeric' | 'decimal' | 'text'

export interface NumberFieldRootContextValue {
  minWithDefault: Accessor<number>
  maxWithDefault: Accessor<number>
  disabled: Accessor<boolean>
  readOnly: Accessor<boolean>
  id: Accessor<string | undefined>
  form: Accessor<string | undefined>
  setValue: (value: number | null, details: NumberFieldRoot.ChangeEventDetails) => boolean
  getStepAmount: (event?: EventWithOptionalKeyState) => number
  incrementValue: (amount: number, params: IncrementValueParameters) => boolean
  inputRef: { current: HTMLInputElement | null }
  setInputElement: Setter<HTMLInputElement | null>
  focusInput: () => void
  allowInputSyncRef: { current: boolean }
  formatOptionsRef: { current: Intl.NumberFormatOptions | undefined }
  valueRef: { current: number | null }
  lastChangedValueRef: { current: number | null }
  hasPendingCommitRef: { current: boolean }
  name: Accessor<string | undefined>
  nameProp: Accessor<string | undefined>
  inputMode: Accessor<InputMode>
  getAllowedNonNumericKeys: () => Set<string>
  min: Accessor<number | undefined>
  max: Accessor<number | undefined>
  setInputValue: Setter<string>
  locale: Accessor<Intl.LocalesArgument | undefined>
  setIsScrubbing: Setter<boolean>
  state: Accessor<NumberFieldRootState>
  onValueCommitted: (value: number | null, eventDetails: NumberFieldRoot.CommitEventDetails) => void
}

export const [NumberFieldRootContextProvider, useNumberFieldRootContext] =
  createContextProvider<NumberFieldRootContextValue>('NumberFieldRoot')
