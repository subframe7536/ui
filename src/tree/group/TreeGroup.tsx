import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, For, omit, Show } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTreeItemContext } from '../item/TreeItemContext'
import { useTreeRootContext } from '../root/TreeRootContext'

export interface TreeGroupState extends Record<string, unknown> {
  /**
   * Whether the owning branch item is open.
   */
  open: boolean
  /**
   * Whether the owning branch item is disabled.
   */
  disabled: boolean
}

export interface TreeGroupProps extends BaseUIComponentProps<'div', TreeGroup.State> {
  /**
   * Whether to keep the nested child group mounted in the DOM while closed.
   * Overrides `keepMounted` on `Tree.Root`.
   */
  keepMounted?: boolean | undefined
  /**
   * Allows the browser's built-in page search to find and expand closed branch contents
   * using `hidden="until-found"`. Overrides `hiddenUntilFound` on `Tree.Root`.
   */
  hiddenUntilFound?: boolean | undefined
}

/**
 * Renders the nested `role="group"` child list of a `Tree.Item`.
 * Optional: when omitted inside `Tree.Item`, a default `role="group"` list is rendered automatically.
 * Renders a `<div>` element.
 */
export function TreeGroup(props: TreeGroupProps): JSX.Element {
  const rootContext = useTreeRootContext()
  const itemContext = useTreeItemContext()
  const [groupElement, setGroupElement] = createSignal<HTMLElement>()

  itemContext.markGroupRendered()

  const hiddenUntilFound = (): boolean => props.hiddenUntilFound ?? rootContext.hiddenUntilFound()
  const keepMounted = (): boolean => props.keepMounted ?? rootContext.keepMounted()

  const shouldRender = (): boolean =>
    itemContext.item.hasChildren && (itemContext.item.open || keepMounted() || hiddenUntilFound())

  createEffect(
    () => [groupElement(), hiddenUntilFound()] as const,
    ([element, enabled]) => {
      if (!element || !enabled) {
        return
      }
      return attachEventListener(element, 'beforematch', () => {
        if (!itemContext.item.open && !itemContext.item.disabled) {
          itemContext.item.expand()
        }
      })
    },
  )

  const state: TreeGroupState = {
    get open() {
      return itemContext.item.open
    },
    get disabled() {
      return itemContext.item.disabled
    },
  }

  const elementProps = omit(props, 'keepMounted', 'hiddenUntilFound', 'ref', 'children')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="div"
        state={state}
        role="group"
        hidden={itemContext.item.open ? undefined : hiddenUntilFound() ? 'until-found' : true}
        {...elementProps}
        data-open={itemContext.item.open ? '' : undefined}
        data-closed={!itemContext.item.open ? '' : undefined}
        data-disabled={itemContext.item.disabled ? '' : undefined}
        ref={[props.ref, setGroupElement]}
      >
        <For each={itemContext.item.children}>{(child) => rootContext.renderItem(child)}</For>
        {props.children}
      </Render>
    </Show>
  )
}

export namespace TreeGroup {
  export type Props = TreeGroupProps
  export type State = TreeGroupState
}
