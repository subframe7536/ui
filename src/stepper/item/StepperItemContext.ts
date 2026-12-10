import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { StepperStatus, StepperValue } from '../root/StepperRoot'

import type { StepperItemState } from './StepperItem'

export interface StepperItemContextValue {
  /**
   * The step's unique value.
   */
  value: Accessor<StepperValue>
  /**
   * The zero-based DOM index of the step, or `-1` before registration.
   */
  index: Accessor<number>
  /**
   * The resolved status of the step (`'completed' | 'active' | 'incomplete'`).
   */
  status: Accessor<StepperStatus>
  /**
   * Whether the step is currently active.
   */
  active: Accessor<boolean>
  /**
   * Whether the step is completed.
   */
  completed: Accessor<boolean>
  /**
   * Whether the step is marked invalid.
   */
  invalid: Accessor<boolean>
  /**
   * Whether the step can be skipped according to `Stepper.Root`'s `canSkipStep` predicate.
   */
  skippable: Accessor<boolean>
  /**
   * Whether the step itself or the stepper root is disabled.
   */
  disabled: Accessor<boolean>
  /**
   * Whether jumping to this step is prevented by linear progression.
   */
  blocked: Accessor<boolean>
  /**
   * Whether the step trigger cannot be activated (disabled or blocked by linear mode).
   */
  triggerDisabled: Accessor<boolean>
  /**
   * Getter-backed reactive item state shared with child parts.
   */
  state: StepperItemState
}

export const [StepperItemContextProvider, useStepperItemContext] =
  createContextProvider<StepperItemContextValue>('StepperItem')
