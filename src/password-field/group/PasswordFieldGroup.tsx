import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { PasswordFieldRoot } from '../root/PasswordFieldRoot'
import { usePasswordFieldRootContext } from '../root/PasswordFieldRootContext'

export interface PasswordFieldGroupState extends PasswordFieldRoot.State {}

export interface PasswordFieldGroupProps extends BaseUIComponentProps<
  'div',
  PasswordFieldGroupState
> {}

/**
 * Groups the password input and its visibility toggle.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Password Field](https://base-ui.com/react/components/password-field)
 */
export function PasswordFieldGroup(props: PasswordFieldGroupProps): JSX.Element {
  const root = usePasswordFieldRootContext()

  const rest = omit(props, 'ref')

  return (
    <Render
      defaultTag="div"
      state={root.state}
      data-revealed={root.state.revealed}
      data-disabled={root.state.disabled}
      data-valid={root.state.valid === true}
      data-invalid={root.state.valid === false}
      data-touched={root.state.touched}
      data-dirty={root.state.dirty}
      data-filled={root.state.filled}
      data-focused={root.state.focused}
      {...rest}
      ref={props.ref}
    />
  )
}

export namespace PasswordFieldGroup {
  export type State = PasswordFieldGroupState
  export type Props = PasswordFieldGroupProps
}
