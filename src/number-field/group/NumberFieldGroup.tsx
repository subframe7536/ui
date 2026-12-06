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
      data-scrubbing={state.scrubbing ? '' : undefined}
      data-disabled={state.disabled ? '' : undefined}
      data-readonly={state.readOnly ? '' : undefined}
      data-required={state.required ? '' : undefined}
      data-valid={state.valid === true ? '' : undefined}
      data-invalid={state.valid === false ? '' : undefined}
      data-touched={state.touched ? '' : undefined}
      data-dirty={state.dirty ? '' : undefined}
      data-filled={state.filled ? '' : undefined}
      data-focused={state.focused ? '' : undefined}
      {...props}
    />
  )
}

export namespace NumberFieldGroup {
  export type State = NumberFieldGroupState
  export type Props = NumberFieldGroupProps
}
