import type { JSX } from '@solidjs/web'
import { createMemo, createSignal } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalMenuRootContext } from '../root/MenuRootContext'

import { MenuGroupProvider } from './MenuGroupContext'

export interface MenuGroupState extends Record<string, unknown> {}

export interface MenuGroupProps extends BaseUIComponentProps<'div', MenuGroupState> {
  /**
   * The content of the component.
   */
  children?: JSX.Element
}

/**
 * Groups related menu items with the corresponding label.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuGroup(props: MenuGroupProps): JSX.Element {
  const filterCtx = useOptionalMenuRootContext()?.filterContext ?? null
  const groupId = createId(() => props.id, 'menu-group')
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const isVisible = createMemo(() => {
    if (!filterCtx || filterCtx.isFilteringDisabled()) {
      return true
    }
    return filterCtx.hasVisibleItemsInGroup(groupId())
  })

  return (
    <MenuGroupProvider value={{ groupId, labelId, setLabelId }}>
      <Render
        defaultTag="div"
        role="group"
        aria-labelledby={props['aria-labelledby'] ?? labelId()}
        hidden={!isVisible() ? true : undefined}
        {...props}
      />
    </MenuGroupProvider>
  )
}

export namespace MenuGroup {
  export type Props = MenuGroupProps
  export type State = MenuGroupState
}
