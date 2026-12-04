import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

import { useMenuGroupContext } from '../group/MenuGroupContext'

export interface MenuGroupLabelState extends Record<string, unknown> {}

export interface MenuGroupLabelProps extends BaseUIComponentProps<'div', MenuGroupLabelState> {}

const EMPTY_STATE: MenuGroupLabelState = {}

/**
 * An accessible label that is automatically associated with its parent group.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuGroupLabel(props: MenuGroupLabelProps): JSX.Element {
  const groupCtx = useMenuGroupContext()
  const id = createId(() => props.id, 'menu-group-label')

  createEffect(id, (nextId) => {
    groupCtx.setLabelId(nextId)
    return () => {
      if (untrack(groupCtx.labelId) === nextId) {
        groupCtx.setLabelId(undefined)
      }
    }
  })

  const rest = omit(props, 'render', 'id', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuGroupLabelState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
      id={id()}
      aria-hidden="true"
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace MenuGroupLabel {
  export type Props = MenuGroupLabelProps
  export type State = MenuGroupLabelState
}
