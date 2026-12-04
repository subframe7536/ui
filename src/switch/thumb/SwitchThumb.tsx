import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SwitchThumbState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as SwitchThumbState, {
            get: (_, key) => context.state()[key as keyof SwitchThumbState],
          }),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Render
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
