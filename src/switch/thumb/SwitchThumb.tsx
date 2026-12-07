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
      data-checked={state.checked}
      data-unchecked={!state.checked}
      data-disabled={state.disabled}
      data-readonly={state.readOnly}
      data-required={state.required}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-dirty={state.dirty}
      data-touched={state.touched}
      data-filled={state.filled}
      data-focused={state.focused}
      {...props}
    />
  )
}

export namespace SwitchThumb {
  export type Props = SwitchThumbProps
  export type State = SwitchThumbState
}
