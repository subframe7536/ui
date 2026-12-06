import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  return (
    <Show when={visible()}>
      <Render
        defaultTag="div"
        render={props.render}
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
