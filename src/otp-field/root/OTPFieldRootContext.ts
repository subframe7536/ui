import type { JSX } from '@solidjs/web'
import type { Accessor, Setter } from 'solid-js'

import type { CompositeItem } from '../../internals/composite'
import { createContextProvider } from '../../internals/create-context-provider'

import type { OTPFieldInputState } from '../input/OTPFieldInput'
import type { OTPFieldRoot, OTPFieldRootState } from './OTPFieldRoot'

export interface OTPFieldSlotItem extends CompositeItem {
  element: Accessor<HTMLInputElement | undefined>
}

export interface OTPFieldRootContextValue {
  activeIndex: Accessor<number>
  autoComplete: Accessor<string | undefined>
  disabled: Accessor<boolean>
  form: Accessor<string | undefined>
  focusInput: (index: number) => void
  queueFocusInput: (index: number, value: string) => void
  getInputId: (index: number) => string | undefined
  handleInputBlur: (event: FocusEvent) => void
  handleInputFocus: (index: number, event: FocusEvent & { currentTarget: HTMLInputElement }) => void
  inputMode: Accessor<JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']>
  inputAriaLabelledBy: Accessor<string | undefined>
  invalid: Accessor<boolean | undefined>
  length: Accessor<number>
  mask: Accessor<boolean>
  pattern: Accessor<string | undefined>
  reportValueInvalid: (value: string, details: OTPFieldRoot.InvalidEventDetails) => void
  readOnly: Accessor<boolean>
  required: Accessor<boolean>
  normalizeValue: Accessor<((value: string) => string) | undefined>
  setFocused: Setter<boolean>
  setValue: (value: string, details: OTPFieldRoot.ChangeEventDetails) => string | null
  state: Accessor<OTPFieldRootState>
  validationType: Accessor<OTPFieldRoot.ValidationType>
  value: Accessor<string>
  registerInput: (item: OTPFieldSlotItem) => () => void
  getInputIndex: (item: OTPFieldSlotItem) => number
}

export const [OTPFieldRootContextProvider, useOTPFieldRootContext] =
  createContextProvider<OTPFieldRootContextValue>('OTPFieldRoot')

export const OTPFieldRootContext = OTPFieldRootContextProvider

export function getOTPFieldInputState(
  state: OTPFieldRootState,
  value: string,
  index: number,
): OTPFieldInputState {
  return {
    ...state,
    value,
    index,
    filled: value !== '',
  }
}
