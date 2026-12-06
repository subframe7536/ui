import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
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

  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={createGetterState(state, [
        'disabled',
        'touched',
        'dirty',
        'valid',
        'filled',
        'focused',
        'value',
        'inputValue',
        'required',
        'readOnly',
        'scrubbing',
      ])}
      role="group"
      data-scrubbing={state().scrubbing ? '' : undefined}
      data-disabled={state().disabled ? '' : undefined}
      data-readonly={state().readOnly ? '' : undefined}
      data-required={state().required ? '' : undefined}
      data-valid={state().valid === true ? '' : undefined}
      data-invalid={state().valid === false ? '' : undefined}
      data-touched={state().touched ? '' : undefined}
      data-dirty={state().dirty ? '' : undefined}
      data-filled={state().filled ? '' : undefined}
      data-focused={state().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace NumberFieldGroup {
  export type State = NumberFieldGroupState
  export type Props = NumberFieldGroupProps
}
