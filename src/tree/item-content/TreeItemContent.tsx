import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTreeItemContext } from '../item/TreeItemContext'
import type { TreeCheckedState } from '../utils/registry'

export interface TreeItemContentState extends Record<string, unknown> {
  /**
   * One-based depth of the item in the tree.
   */
  level: number
  /**
   * Whether the branch item is open.
   */
  open: boolean
  /**
   * Whether the item is selected.
   */
  selected: boolean
  /**
   * The check state of the item (`'checked'`, `'unchecked'`, or `'indeterminate'`).
   */
  checkedState: TreeCheckedState
  /**
   * Whether the item is disabled.
   */
  disabled: boolean
  /**
   * Whether the item has no children and cannot load any.
   */
  leaf: boolean
  /**
   * Whether a lazy branch item is currently loading its children.
   */
  loading: boolean
  /**
   * Whether the item currently holds focus within the tree.
   */
  focused: boolean
}

export interface TreeItemContentProps extends BaseUIComponentProps<'div', TreeItemContent.State> {}

/**
 * Row container for a `Tree.Item` that carries the item's own state attributes
 * (`data-selected`, `data-focused`, `data-open`, etc.) without leaking to nested children.
 * Renders a `<div>` element.
 */
export function TreeItemContent(props: TreeItemContentProps): JSX.Element {
  const itemContext = useTreeItemContext()

  const state: TreeItemContentState = {
    get level() {
      return itemContext.item.level
    },
    get open() {
      return itemContext.item.open
    },
    get selected() {
      return itemContext.item.selected
    },
    get checkedState() {
      return itemContext.item.checkedState
    },
    get disabled() {
      return itemContext.item.disabled
    },
    get leaf() {
      return itemContext.item.leaf
    },
    get loading() {
      return itemContext.item.loading
    },
    get focused() {
      return itemContext.item.focused
    },
  }

  const elementProps = omit(props, 'children')

  return (
    <Render
      defaultTag="div"
      state={state}
      {...elementProps}
      data-open={itemContext.item.open ? '' : undefined}
      data-closed={itemContext.item.hasChildren && !itemContext.item.open ? '' : undefined}
      data-selected={itemContext.item.selected ? '' : undefined}
      data-checked={itemContext.item.checkedState === 'checked' ? '' : undefined}
      data-indeterminate={itemContext.item.checkedState === 'indeterminate' ? '' : undefined}
      data-disabled={itemContext.item.disabled ? '' : undefined}
      data-leaf={itemContext.item.leaf ? '' : undefined}
      data-loading={itemContext.item.loading ? '' : undefined}
      data-focused={itemContext.item.focused ? '' : undefined}
    >
      {props.children}
    </Render>
  )
}

export namespace TreeItemContent {
  export type Props = TreeItemContentProps
  export type State = TreeItemContentState
}
