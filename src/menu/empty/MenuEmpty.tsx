import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useMenuFilterPart } from '../filter-root/MenuFilterContext'

export interface MenuEmptyState extends Record<string, unknown> {}

export interface MenuEmptyProps extends BaseUIComponentProps<'div', MenuEmptyState> {}

const EMPTY_STATE: MenuEmptyState = {}

/**
 * A message shown when the menu has no matching items.
 * Requires the menu to be wrapped in `Menu.FilterProvider`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuEmpty(props: MenuEmptyProps): JSX.Element {
  const filterCtx = useMenuFilterPart('Empty')

  const visible = createMemo(() => !filterCtx.hasVisibleItems())

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuEmptyState) => JSX.Element)(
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
    <Show when={visible()}>
      <Render
        role="status"
        aria-live="polite"
        aria-atomic="true"
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </Show>
  )
}

export namespace MenuEmpty {
  export type State = MenuEmptyState
  export type Props = MenuEmptyProps
}
