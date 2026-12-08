import type { JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTreeItemContext } from '../item/TreeItemContext'

export interface TreeItemLabelState extends Record<string, unknown> {
  /**
   * Whether the owning item is selected.
   */
  selected: boolean
  /**
   * Whether the owning item is disabled.
   */
  disabled: boolean
  /**
   * Whether the owning branch item is expanded.
   */
  expanded: boolean
}

export interface TreeItemLabelProps extends BaseUIComponentProps<'span', TreeItemLabel.State> {}

/**
 * Displays the text label of the surrounding `Tree.Item`, defaulting to `item.label`
 * when no `children` are provided.
 * Renders a `<span>` element.
 */
export function TreeItemLabel(props: TreeItemLabelProps): JSX.Element {
  const itemContext = useTreeItemContext()

  const state: TreeItemLabelState = {
    get selected() {
      return itemContext.item.selected
    },
    get disabled() {
      return itemContext.item.disabled
    },
    get expanded() {
      return itemContext.item.expanded
    },
  }

  const elementProps = omit(props, 'children')

  return (
    <Render defaultTag="span" state={state} {...elementProps}>
      <Show when={props.children !== undefined} fallback={itemContext.item.label}>
        {props.children}
      </Show>
    </Render>
  )
}

export namespace TreeItemLabel {
  export type Props = TreeItemLabelProps
  export type State = TreeItemLabelState
}
