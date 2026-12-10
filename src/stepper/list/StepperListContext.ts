import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { StepperTriggerRegistration } from '../root/StepperRootContext'

export interface StepperListContextValue {
  /**
   * Registers a step trigger in the composite navigation collection.
   */
  registerCompositeItem: (item: StepperTriggerRegistration) => () => void
  /**
   * Returns the roving `tabindex` (`0` or `-1`) for a step trigger.
   */
  getItemTabIndex: (item: StepperTriggerRegistration) => 0 | -1
  /**
   * The currently focused composite item index.
   */
  activeIndex: Accessor<number>
  /**
   * Updates the active composite item index.
   */
  setActiveIndex: (index: number) => void
  /**
   * Registered triggers in DOM order.
   */
  compositeItems: Accessor<Array<StepperTriggerRegistration>>
}

export const [StepperListContextProvider, useStepperListContext] =
  createContextProvider<StepperListContextValue>('StepperList')
