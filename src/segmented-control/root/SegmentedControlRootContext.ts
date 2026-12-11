import type { Accessor } from 'solid-js'

import type { CompositeItem } from '../../internals/composite'
import { createContextProvider } from '../../internals/create-context-provider'
import type { FieldValidation } from '../../internals/field-root-context'
import type { Orientation } from '../../internals/types'

import type { SegmentedControlRootChangeEventReason } from './SegmentedControlRoot'

export interface SegmentedControlCompositeItem extends CompositeItem {
  value: Accessor<string>
  itemDisabled: Accessor<boolean>
}

export interface SegmentedControlRootContextValue {
  rootElement: Accessor<HTMLDivElement | null>
  value: Accessor<string | null>
  disabled: Accessor<boolean>
  rootDisabled: Accessor<boolean>
  toolbarDisabled: Accessor<boolean>
  readOnly: Accessor<boolean>
  required: Accessor<boolean>
  orientation: Accessor<Orientation>
  loop: Accessor<boolean>
  name: Accessor<string | undefined>
  groupName: Accessor<string>
  form: Accessor<string | undefined>
  items: Accessor<Array<SegmentedControlCompositeItem>>
  isChecked: (value: string) => boolean
  selectValue: (
    value: string | null,
    options?: {
      reason?: SegmentedControlRootChangeEventReason
      event?: Event
      trigger?: Element
    },
  ) => boolean
  registerItem: (item: SegmentedControlCompositeItem) => () => void
  getItemTabIndex: (item: SegmentedControlCompositeItem) => 0 | -1
  setActiveItem: (item: SegmentedControlCompositeItem) => void
  getItemElement: (value: string) => HTMLElement | undefined
  validation: FieldValidation
}

export const [SegmentedControlRootContextProvider, useSegmentedControlRootContext] =
  createContextProvider<SegmentedControlRootContextValue>('SegmentedControlRoot')
