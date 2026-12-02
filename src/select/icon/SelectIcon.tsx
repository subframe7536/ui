import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectIconState extends Record<string, unknown> {
  open: boolean
}

export interface SelectIconProps extends BaseUIComponentProps<'span', SelectIconState> {}

/**
 * An icon that indicates that the trigger button opens a select.
 * Renders a `<span>` element.
 */
export function SelectIcon(props: SelectIconProps): JSX.Element {
  const ctx = useSelectContext()

  const state = (): SelectIconState => ({
    open: ctx.open(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'children')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectIconState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
      aria-hidden="true"
      data-popup-open={ctx.open() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      {props.children ?? '▼'}
    </Render>
  )
}

export namespace SelectIcon {
  export type Props = SelectIconProps
  export type State = SelectIconState
}
