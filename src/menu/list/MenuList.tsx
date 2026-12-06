import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useMenuRootContext } from '../root/MenuRootContext'

export interface MenuListState extends Record<string, unknown> {}

export interface MenuListProps extends BaseUIComponentProps<'div', MenuListState> {}

const EMPTY_STATE: MenuListState = {}

/**
 * Groups menu items so other content, such as a filter input, can share the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuList(props: MenuListProps): JSX.Element {
  const ctx = useMenuRootContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const id = createId(() => props.id, 'menu-list')

  createEffect(id, (nextId) => {
    ctx.setListId(nextId)
    return () => {
      if (untrack(ctx.listId) === nextId) {
        ctx.setListId(undefined)
      }
    }
  })

  createEffect(el, (node) => {
    ctx.setListElement(node)
    return () => {
      if (untrack(ctx.listElement) === node) {
        ctx.setListElement(undefined)
      }
    }
  })

  const ariaLabelledBy = createMemo(() => {
    if (props['aria-labelledby'] !== undefined) {
      return props['aria-labelledby']
    }
    if (props['aria-label'] !== undefined) {
      return undefined
    }
    return ctx.activeTriggerId() ?? ctx.triggerElement()?.id ?? undefined
  })

  const rest = omit(props, 'render', 'id', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      id={id()}
      role="menu"
      tabindex={-1}
      aria-orientation={ctx.orientation() === 'horizontal' ? 'horizontal' : undefined}
      aria-labelledby={ariaLabelledBy()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace MenuList {
  export type Props = MenuListProps
  export type State = MenuListState
}
