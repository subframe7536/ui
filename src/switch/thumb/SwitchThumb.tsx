import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  const state = useSwitchRootContext()
  return (
    <Render
      defaultTag="span"
      state={state}
      data-checked={state.checked ? '' : undefined}
      data-unchecked={state.checked ? undefined : ''}
      data-disabled={state.disabled ? '' : undefined}
      data-readonly={state.readOnly ? '' : undefined}
      data-required={state.required ? '' : undefined}
      data-valid={state.valid === true ? '' : undefined}
      data-invalid={state.valid === false ? '' : undefined}
      data-dirty={state.dirty ? '' : undefined}
      data-touched={state.touched ? '' : undefined}
      data-filled={state.filled ? '' : undefined}
      data-focused={state.focused ? '' : undefined}
      {...props}
    />
  )
}

export namespace SwitchThumb {
  export type Props = SwitchThumbProps
  export type State = SwitchThumbState
}
