import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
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

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={createGetterState(root.state, [
        'disabled',
        'touched',
        'dirty',
        'valid',
        'filled',
        'focused',
        'revealed',
      ])}
      data-revealed={root.state().revealed ? '' : undefined}
      data-disabled={root.state().disabled ? '' : undefined}
      data-valid={root.state().valid === true ? '' : undefined}
      data-invalid={root.state().valid === false ? '' : undefined}
      data-touched={root.state().touched ? '' : undefined}
      data-dirty={root.state().dirty ? '' : undefined}
      data-filled={root.state().filled ? '' : undefined}
      data-focused={root.state().focused ? '' : undefined}
      {...rest}
      ref={props.ref}
      class={typeof props.class === 'function' ? props.class(root.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(root.state()) : props.style}
    />
  )
}

export namespace PasswordFieldGroup {
  export type State = PasswordFieldGroupState
  export type Props = PasswordFieldGroupProps
}
