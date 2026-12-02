import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectListState extends Record<string, unknown> {}

export interface SelectListProps extends BaseUIComponentProps<'div', SelectListState> {}

/**
 * A container for the list of select items.
 * Renders a `<div>` element with `role="listbox"`.
 */
export function SelectList(props: SelectListProps): JSX.Element {
  const ctx = useSelectContext()

  createEffect(
    () => true,
    () => {
      ctx.setHasExplicitList(true)
      return () => {
        ctx.setHasExplicitList(false)
      }
    },
  )

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setListId(id)
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectListState) => JSX.Element)(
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
      id={props.id ?? ctx.listId()}
      role="listbox"
      aria-multiselectable={ctx.multiple() ? 'true' : undefined}
      aria-readonly={ctx.readOnly() ? 'true' : undefined}
      aria-labelledby={props['aria-labelledby'] ?? ctx.labelId()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace SelectList {
  export type Props = SelectListProps
  export type State = SelectListState
}
