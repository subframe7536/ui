import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldStepperButton } from '../root/useNumberFieldStepperButton'

export interface NumberFieldDecrementState extends NumberFieldRootState {}

export interface NumberFieldDecrementProps
  extends NativeButtonProps, BaseUIComponentProps<'button', NumberFieldDecrementState> {}

/**
 * A stepper button that decreases the field value when clicked.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldDecrement(props: NumberFieldDecrementProps): JSX.Element {
  return useNumberFieldStepperButton(props, false)
}

export namespace NumberFieldDecrement {
  export type State = NumberFieldDecrementState
  export type Props = NumberFieldDecrementProps
}
