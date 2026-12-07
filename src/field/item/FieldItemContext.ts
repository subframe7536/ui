import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface FieldItemContextValue {
  disabled: Accessor<boolean>
}

const DEFAULT_FIELD_ITEM_CONTEXT: FieldItemContextValue = {
  disabled: () => false,
}

export const [FieldItemContextProvider, useFieldItemContext] =
  createContextProvider<FieldItemContextValue>('FieldItem', {
    defaultValue: DEFAULT_FIELD_ITEM_CONTEXT,
  })

export const FieldItemContext = FieldItemContextProvider
