import type { JSX } from '@solidjs/web'
import { Show, createMemo } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuFilterPart } from '../filter-root/MenuFilterContext'

export interface MenuEmptyState extends Record<string, unknown> {}

export interface MenuEmptyProps extends BaseUIComponentProps<'div', MenuEmptyState> {}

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

  return (
    <Show when={visible()}>
      <Render defaultTag="div" role="status" aria-live="polite" aria-atomic="true" {...props} />
    </Show>
  )
}

export namespace MenuEmpty {
  export type State = MenuEmptyState
  export type Props = MenuEmptyProps
}
