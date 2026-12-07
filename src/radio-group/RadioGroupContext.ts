import type { Accessor, Setter } from 'solid-js'

import type { CompositeItem } from '../internals/composite'
import { createContextProvider } from '../internals/create-context-provider'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import type { FieldValidation } from '../internals/field-root-context'
import type { LabelableContextValue } from '../internals/labelable-provider'
import type { REASONS } from '../internals/reasons'

export interface RadioCompositeItem extends CompositeItem {
  checked: Accessor<boolean>
}

export interface RadioGroupContextValue<Value = any> {
  disabled: Accessor<boolean>
  readOnly: Accessor<boolean>
  required: Accessor<boolean>
  form: Accessor<string | undefined>
  name: Accessor<string | undefined>
  checkedValue: Accessor<Value | undefined>
  setCheckedValue: (
    value: Value,
    eventDetails: BaseUIChangeEventDetails<typeof REASONS.none>,
  ) => void
  touched: Accessor<boolean>
  setTouched: Setter<boolean>
  validation: FieldValidation
  registerInputRef: (element: HTMLInputElement | null) => void | (() => void)
  registerItem: (item: RadioCompositeItem) => () => void
  getItemTabIndex: (item: RadioCompositeItem) => 0 | -1
  setActiveItem: (item: RadioCompositeItem) => void
  registerControlId: LabelableContextValue['registerControlId']
}

const [RadioGroupContextProvider, useRawRadioGroupContext] =
  createContextProvider<RadioGroupContextValue>('RadioGroup')

export { RadioGroupContextProvider }

export function useRadioGroupContext(): RadioGroupContextValue | undefined {
  return useRawRadioGroupContext(true)
}

export const RadioGroupContext = RadioGroupContextProvider
