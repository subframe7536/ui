import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
import type { SwitchRootState } from '../root/SwitchRoot'
import { useSwitchRootContext } from '../root/SwitchRootContext'

export interface SwitchThumbState extends SwitchRootState {}

export interface SwitchThumbProps extends BaseUIComponentProps<'span', SwitchThumbState> {}

/**
 * The movable part of the switch that indicates whether the switch is on or off.
 * Renders a `<span>`.
 *
 * Documentation: [Base UI Switch](https://base-ui.com/react/components/switch)
 */
export function SwitchThumb(props: SwitchThumbProps): JSX.Element {
  const context = useSwitchRootContext()
  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      defaultTag="span"
      render={props.render}
      state={createGetterState(context.state, [
        'disabled',
        'touched',
        'dirty',
        'valid',
        'filled',
        'focused',
        'checked',
        'readOnly',
        'required',
      ])}
      data-checked={context.state().checked ? '' : undefined}
      data-unchecked={context.state().checked ? undefined : ''}
      data-disabled={context.state().disabled ? '' : undefined}
      data-readonly={context.state().readOnly ? '' : undefined}
      data-required={context.state().required ? '' : undefined}
      data-valid={context.state().valid === true ? '' : undefined}
      data-invalid={context.state().valid === false ? '' : undefined}
      data-dirty={context.state().dirty ? '' : undefined}
      data-touched={context.state().touched ? '' : undefined}
      data-filled={context.state().filled ? '' : undefined}
      data-focused={context.state().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(context.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(context.state()) : props.style}
    />
  )
}

export namespace SwitchThumb {
  export type Props = SwitchThumbProps
  export type State = SwitchThumbState
}
