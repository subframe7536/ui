import { createContextProvider } from '../../internals/create-context-provider'

import type { SwitchRootState } from './SwitchRoot'

export type SwitchRootContextValue = SwitchRootState

/**
 * @internal
 */
export const [SwitchRootContext, useSwitchRootContext] =
  createContextProvider<SwitchRootContextValue>('SwitchRoot')
