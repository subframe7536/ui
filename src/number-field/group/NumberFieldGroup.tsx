import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldRootContext } from '../root/NumberFieldRootContext'

export interface NumberFieldGroupState extends NumberFieldRootState {}

export interface NumberFieldGroupProps extends BaseUIComponentProps<'div', NumberFieldGroupState> {}

/**
 * Groups the input with the increment and decrement buttons.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldGroup(props: NumberFieldGroupProps): JSX.Element {
  const { state } = useNumberFieldRootContext()

  return (
    <Render
      defaultTag="div"
      state={state}
      role="group"
      data-scrubbing={state.scrubbing}
      data-disabled={state.disabled}
      data-readonly={state.readOnly}
      data-required={state.required}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...props}
    />
  )
}

export namespace NumberFieldGroup {
  export type State = NumberFieldGroupState
  export type Props = NumberFieldGroupProps
}
