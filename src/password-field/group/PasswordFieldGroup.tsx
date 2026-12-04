import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PasswordFieldGroupState) => JSX.Element)(
          p as Record<string, unknown>,
          root.state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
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
