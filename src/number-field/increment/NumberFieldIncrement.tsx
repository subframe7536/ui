import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldStepperButton } from '../root/useNumberFieldStepperButton'

export interface NumberFieldIncrementState extends NumberFieldRootState {}

export interface NumberFieldIncrementProps
  extends NativeButtonProps, BaseUIComponentProps<'button', NumberFieldIncrementState> {}

/**
 * A stepper button that increases the field value when clicked.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldIncrement(props: NumberFieldIncrementProps): JSX.Element {
  return useNumberFieldStepperButton(props, true)
}

export namespace NumberFieldIncrement {
  export type State = NumberFieldIncrementState
  export type Props = NumberFieldIncrementProps
}
