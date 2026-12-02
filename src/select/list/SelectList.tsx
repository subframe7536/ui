import type { JSX } from '@solidjs/web'
import { createEffect, omit, onCleanup, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectListState extends Record<string, unknown> {}

export interface SelectListProps extends BaseUIComponentProps<'div', SelectListState> {}

export function SelectList(props: SelectListProps): JSX.Element {
  const ctx = useSelectContext()

  ctx.setHasExplicitList(true)
  onCleanup(() => {
    ctx.setHasExplicitList(false)
  })

  createEffect(
    () => props.id,
    (id) => {
      if (id) {
        ctx.setListId(id)
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: JSX.HTMLAttributes<HTMLDivElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, EMPTY_STATE)) : <div {...p} />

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
