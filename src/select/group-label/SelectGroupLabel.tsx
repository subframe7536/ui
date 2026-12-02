import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE, createId } from '../../internals/utils'

import { useOptionalSelectGroupContext } from '../root/SelectRootContext'

export interface SelectGroupLabelState extends Record<string, unknown> {}

export interface SelectGroupLabelProps extends BaseUIComponentProps<'div', SelectGroupLabelState> {}

/**
 * An accessible label that is automatically associated with its parent group.
 * Renders a `<div>` element.
 */
export function SelectGroupLabel(props: SelectGroupLabelProps): JSX.Element {
  const groupCtx = useOptionalSelectGroupContext()
  const id = createId(() => props.id, 'select-group-label')

  createEffect(id, (resolvedId) => {
    groupCtx?.setLabelId(resolvedId)
    return () => {
      groupCtx?.setLabelId(undefined)
    }
  })

  const rest = omit(props, 'render', 'class', 'style', 'id')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectGroupLabelState) => JSX.Element)(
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
      role="presentation"
      {...rest}
      id={id()}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace SelectGroupLabel {
  export type Props = SelectGroupLabelProps
  export type State = SelectGroupLabelState
}
