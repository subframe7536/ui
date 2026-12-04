import type { JSX } from '@solidjs/web'

import { Input } from '../../input/Input'
import type {
  InputChangeEventDetails,
  InputChangeEventReason,
  InputProps,
  InputState,
} from '../../input/Input'

export type FieldControlState = InputState
export type FieldControlChangeEventReason = InputChangeEventReason
export type FieldControlChangeEventDetails = InputChangeEventDetails
export interface FieldControlProps extends InputProps {}

/**
 * The form control to label and validate.
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldControl(props: FieldControlProps): JSX.Element {
  return <Input {...props} />
}

export namespace FieldControl {
  export type State = FieldControlState
  export type Props = FieldControlProps
  export type ChangeEventReason = FieldControlChangeEventReason
  export type ChangeEventDetails = FieldControlChangeEventDetails
}
