import { createContextProvider } from '../../internals/create-context-provider'

import type { SwitchRootState } from './SwitchRoot'

export interface SwitchRootContextValue {
  /**
   * Returns the current component state.
   */
  state: () => SwitchRootState
}

/**
 * @internal
 */
export const [SwitchRootContext, useSwitchRootContext] =
  createContextProvider<SwitchRootContextValue>('SwitchRoot')
