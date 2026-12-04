import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ToolbarGroupContextValue {
  disabled: Accessor<boolean>
}

const [ToolbarGroupContextProvider, , useToolbarGroupContext] =
  createContextProvider<ToolbarGroupContextValue>('ToolbarGroup')

export { ToolbarGroupContextProvider, useToolbarGroupContext }
