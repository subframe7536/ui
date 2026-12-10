/**
 * Indicates the current status of the step.
 * @type {'completed' | 'active' | 'incomplete'}
 */
export const status = 'data-status'
/**
 * Present when the step is currently active.
 */
export const active = 'data-active'
/**
 * Present when the step is completed.
 */
export const completed = 'data-completed'
/**
 * Present when the step is in an invalid state.
 */
export const invalid = 'data-invalid'
/**
 * Present when the step can be skipped via `Stepper.Root`'s `canSkipStep` predicate.
 */
export const skippable = 'data-skippable'
/**
 * Present when the step is disabled.
 */
export const disabled = 'data-disabled'
/**
 * Indicates the orientation of the stepper.
 * @type {'horizontal' | 'vertical'}
 */
export const orientation = 'data-orientation'
