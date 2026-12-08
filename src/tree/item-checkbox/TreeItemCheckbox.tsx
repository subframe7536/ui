import type { JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTreeItemContext } from '../item/TreeItemContext'
import { useTreeRootContext } from '../root/TreeRootContext'
import type { TreeCheckedState } from '../utils/registry'

export interface TreeItemCheckboxState extends Record<string, unknown> {
  /**
   * The check state of the owning item (`'checked'`, `'unchecked'`, or `'indeterminate'`).
   */
  checkedState: TreeCheckedState
  /**
   * Whether the owning item is checked.
   */
  checked: boolean
  /**
   * Whether the owning item is indeterminate.
   */
  indeterminate: boolean
  /**
   * Whether the owning item is disabled.
   */
  disabled: boolean
}

export interface TreeItemCheckboxProps extends BaseUIComponentProps<
  'button',
  TreeItemCheckbox.State
> {}

/**
 * Checkbox control bound to the check state of the surrounding `Tree.Item`.
 * Renders nothing unless `checkable` is enabled on `Tree.Root`.
 * Renders a `<button>` element.
 */
export function TreeItemCheckbox(props: TreeItemCheckboxProps): JSX.Element {
  const rootContext = useTreeRootContext()
  const itemContext = useTreeItemContext()

  const checked = (): boolean => itemContext.item.checkedState === 'checked'
  const indeterminate = (): boolean => itemContext.item.checkedState === 'indeterminate'
  const unchecked = (): boolean => itemContext.item.checkedState === 'unchecked'

  const state: TreeItemCheckboxState = {
    get checkedState() {
      return itemContext.item.checkedState
    },
    get checked() {
      return checked()
    },
    get indeterminate() {
      return indeterminate()
    },
    get disabled() {
      return itemContext.item.disabled
    },
  }

  const onInternalClick = (event: MouseEvent) => {
    event.preventDefault()
    rootContext.state.setChecked(itemContext.item.key, !checked(), event)
  }

  const elementProps = omit(props, 'onClick', 'children')

  return (
    <Show when={rootContext.state.options.checkable()}>
      <Render
        defaultTag="button"
        state={state}
        type="button"
        {...elementProps}
        aria-hidden="true"
        tabindex={-1}
        disabled={itemContext.item.disabled || undefined}
        data-tree-checkbox=""
        data-checked={checked() ? '' : undefined}
        data-unchecked={unchecked() ? '' : undefined}
        data-indeterminate={indeterminate() ? '' : undefined}
        data-disabled={itemContext.item.disabled ? '' : undefined}
        onClick={composeHandlers(props.onClick, onInternalClick)}
      >
        {props.children}
      </Render>
    </Show>
  )
}

export namespace TreeItemCheckbox {
  export type Props = TreeItemCheckboxProps
  export type State = TreeItemCheckboxState
}
