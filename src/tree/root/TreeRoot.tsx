import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, For, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { TreeItemCheckbox } from '../item-checkbox/TreeItemCheckbox'
import { TreeItemLabel } from '../item-label/TreeItemLabel'
import { TreeItemTrigger } from '../item-trigger/TreeItemTrigger'
import { TreeItem } from '../item/TreeItem'
import type { TreeCheckedState, TreeSelectionMode } from '../utils/registry'
import { createTreeState } from '../utils/state'
import type {
  TreeItemInstance,
  TreeRootChangeEventDetails,
  TreeRootChangeEventReason,
} from '../utils/state'

import { TreeRootProvider } from './TreeRootContext'

export type {
  TreeCheckedState,
  TreeItemInstance,
  TreeRootChangeEventDetails,
  TreeRootChangeEventReason,
  TreeSelectionMode,
}

export interface TreeRootState extends Record<string, unknown> {
  /**
   * The active selection mode (`'none'`, `'single'`, or `'multiple'`).
   */
  selectionMode: TreeSelectionMode
  /**
   * Whether checkboxes are enabled on tree items.
   */
  checkable: boolean
}

export interface TreeRootActions<T = unknown> {
  /** Expands a branch. A lazy branch loads its children first. */
  expand: (key: string) => void
  /** Collapses an expanded branch. */
  collapse: (key: string) => void
  /** Toggles a branch's expansion state. */
  toggle: (key: string) => void
  /** Expands every enabled branch. */
  expandAll: () => void
  /** Collapses every expanded branch except disabled ones. */
  collapseAll: () => void
  /** Expands every ancestor of the item so it becomes visible. */
  expandTo: (key: string) => void
  /** Selects the item. */
  select: (key: string) => void
  /** Removes the item from the selection. */
  deselect: (key: string) => void
  /** Toggles selection of the item. */
  toggleSelect: (key: string) => void
  /** Selects every enabled loaded item in `'multiple'` mode. */
  selectAll: () => void
  /** Clears all selected items. */
  clearSelection: () => void
  /** Checks the item (and enabled descendants when `checkCascade` is enabled). */
  check: (key: string) => void
  /** Unchecks the item (and enabled descendants when `checkCascade` is enabled). */
  uncheck: (key: string) => void
  /** Toggles the check state of the item. */
  toggleCheck: (key: string) => void
  /** Moves the roving tab stop and DOM focus to the item, expanding ancestors if needed. */
  focus: (key: string) => void
  /** Returns the item instance for a key, or `undefined`. */
  getItem: (key: string) => TreeItemInstance<T> | undefined
  /** Returns whether the branch with this key is currently loading its children. */
  isLoading: (key: string) => boolean
  /** Returns the currently expanded keys. */
  getExpandedKeys: () => ReadonlyArray<string>
  /** Returns the currently selected keys. */
  getSelectedKeys: () => ReadonlyArray<string>
  /** Returns the currently checked keys. */
  getCheckedKeys: () => ReadonlyArray<string>
  /** Returns the currently focused item key, if any. */
  getFocusedKey: () => string | undefined
  /** Returns the visible items in pre-order. */
  getFlattenedItems: () => ReadonlyArray<TreeItemInstance<T>>
}

export interface TreeRootProps<T = unknown> extends BaseUIComponentProps<'ul', TreeRoot.State> {
  /**
   * The root items to render in the tree.
   */
  items: ReadonlyArray<T>
  /**
   * Returns the unique, stable key of an item.
   */
  getKey: (item: T) => string
  /**
   * Returns the children of an item. Return `undefined` or an empty array when the item
   * has no children; with `loadChildren`, `undefined` makes it a lazy branch.
   */
  getChildren?: ((item: T) => ReadonlyArray<T> | undefined) | undefined
  /**
   * Returns the text used for the item's accessible name, default label, and typeahead.
   * Defaults to the item itself when it is a string, otherwise its key.
   */
  getItemLabel?: ((item: T) => string | undefined) | undefined
  /**
   * Returns whether an item is disabled.
   */
  isItemDisabled?: ((item: T) => boolean) | undefined
  /**
   * Marks an item as a leaf so it is never treated as a lazy branch when `loadChildren` is set.
   */
  isLeaf?: ((item: T) => boolean) | undefined
  /**
   * Loads the children of a lazy branch on demand.
   */
  loadChildren?: ((item: T) => Promise<ReadonlyArray<T>>) | undefined
  /**
   * Callback fired after `loadChildren` resolves for an item.
   */
  onLoadChildrenSuccess?: ((details: { item: T; children: ReadonlyArray<T> }) => void) | undefined
  /**
   * Callback fired when `loadChildren` rejects or throws for an item.
   */
  onLoadChildrenError?: ((details: { item: T; error: unknown }) => void) | undefined
  /**
   * Controlled keys of expanded branches.
   */
  expandedKeys?: ReadonlyArray<string> | undefined
  /**
   * Initial keys of expanded branches for uncontrolled usage.
   * @default []
   */
  defaultExpandedKeys?: ReadonlyArray<string> | undefined
  /**
   * Event handler called when the expanded keys change.
   */
  onExpandedKeysChange?:
    | ((keys: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)
    | undefined
  /**
   * Whether clicking a branch row toggles its expansion state.
   * @default true
   */
  expandOnClick?: boolean | undefined
  /**
   * How many items can be selected (`'none'`, `'single'`, or `'multiple'`).
   * @default 'single'
   */
  selectionMode?: TreeSelectionMode | undefined
  /**
   * Controlled keys of selected items.
   */
  selectedKeys?: ReadonlyArray<string> | undefined
  /**
   * Initial keys of selected items for uncontrolled usage.
   * @default []
   */
  defaultSelectedKeys?: ReadonlyArray<string> | undefined
  /**
   * Event handler called when the selected keys change.
   */
  onSelectedKeysChange?:
    | ((keys: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)
    | undefined
  /**
   * Whether items expose a check state (`aria-checked` and `Tree.ItemCheckbox`).
   * @default false
   */
  checkable?: boolean | undefined
  /**
   * Whether checking a branch cascades to enabled descendants and derives indeterminate state.
   * @default true
   */
  checkCascade?: boolean | undefined
  /**
   * Controlled keys of checked items.
   */
  checkedKeys?: ReadonlyArray<string> | undefined
  /**
   * Initial keys of checked items for uncontrolled usage.
   * @default []
   */
  defaultCheckedKeys?: ReadonlyArray<string> | undefined
  /**
   * Event handler called when the checked keys change.
   */
  onCheckedKeysChange?:
    | ((keys: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)
    | undefined
  /**
   * Whether typing characters moves focus to the next matching visible item.
   * @default true
   */
  typeahead?: boolean | undefined
  /**
   * Callback fired when an item is activated with `Enter`.
   */
  onAction?: ((item: TreeItemInstance<T>) => void) | undefined
  /**
   * Whether collapsed branches keep their child `role="group"` mounted in the DOM.
   * @default false
   */
  keepMounted?: boolean | undefined
  /**
   * Renders each visible item. Defaults to a `Tree.Item` with `Tree.ItemTrigger`,
   * `Tree.ItemCheckbox`, and `Tree.ItemLabel`.
   */
  renderItem?: ((item: TreeItemInstance<T>) => JSX.Element) | undefined
  /**
   * A ref callback receiving imperative tree actions.
   */
  actionsRef?: ((actions: TreeRootActions<T>) => void) | undefined
}

function DefaultTreeItem<T>(props: { item: TreeItemInstance<T> }): JSX.Element {
  return (
    <TreeItem item={props.item}>
      <TreeItemTrigger />
      <TreeItemCheckbox />
      <TreeItemLabel />
    </TreeItem>
  )
}

/**
 * Groups all parts of an accessible hierarchical tree view with keyboard navigation,
 * expansion, single/multi selection, cascading checkboxes, and lazy loading.
 * Renders a `<ul>` element with `role="tree"`.
 */
export function TreeRoot<T = unknown>(props: TreeRootProps<T>): JSX.Element {
  const [rootElement, setRootElement] = createSignal<HTMLElement>()

  const treeState = createTreeState<T>({
    items: () => props.items,
    getKey: (item) => props.getKey(item),
    getChildren: (item) => props.getChildren?.(item),
    getItemLabel: (item) => props.getItemLabel?.(item),
    isItemDisabled: (item) => Boolean(props.isItemDisabled?.(item)),
    isLeaf: (item) => Boolean(props.isLeaf?.(item)),
    get loadChildren() {
      return props.loadChildren
    },
    onLoadChildrenSuccess: (details) => props.onLoadChildrenSuccess?.(details),
    onLoadChildrenError: (details) => props.onLoadChildrenError?.(details),
    expandedKeys: () => props.expandedKeys,
    defaultExpandedKeys: () => props.defaultExpandedKeys,
    onExpandedKeysChange: (keys, details) => props.onExpandedKeysChange?.(keys, details),
    expandOnClick: () => props.expandOnClick !== false,
    selectionMode: () => props.selectionMode ?? 'single',
    selectedKeys: () => props.selectedKeys,
    defaultSelectedKeys: () => props.defaultSelectedKeys,
    onSelectedKeysChange: (keys, details) => props.onSelectedKeysChange?.(keys, details),
    checkable: () => Boolean(props.checkable),
    checkCascade: () => props.checkCascade !== false,
    checkedKeys: () => props.checkedKeys,
    defaultCheckedKeys: () => props.defaultCheckedKeys,
    onCheckedKeysChange: (keys, details) => props.onCheckedKeysChange?.(keys, details),
    typeahead: () => props.typeahead !== false,
    onAction: (item) => props.onAction?.(item),
  })

  createEffect(rootElement, (element) => {
    if (!element) {
      return
    }
    return treeState.navigation.registerRoot(element)
  })

  const actions: TreeRootActions<T> = {
    expand: (key) => treeState.expand(key),
    collapse: (key) => treeState.collapse(key),
    toggle: (key) => treeState.toggle(key),
    expandAll: () => treeState.expandAll(),
    collapseAll: () => treeState.collapseAll(),
    expandTo: (key) => treeState.expandTo(key),
    select: (key) => treeState.select(key),
    deselect: (key) => treeState.deselect(key),
    toggleSelect: (key) => treeState.toggleSelect(key),
    selectAll: () => treeState.selectAll(),
    clearSelection: () => treeState.clearSelection(),
    check: (key) => treeState.check(key),
    uncheck: (key) => treeState.uncheck(key),
    toggleCheck: (key) => treeState.toggleCheck(key),
    focus: (key) => treeState.focus(key),
    getItem: (key) => treeState.getItem(key),
    isLoading: (key) => treeState.isLoading(key),
    getExpandedKeys: () => treeState.expandedKeys(),
    getSelectedKeys: () => treeState.selectedKeys(),
    getCheckedKeys: () => treeState.checkedKeys(),
    getFocusedKey: () => treeState.navigation.focusedKey(),
    getFlattenedItems: () => treeState.flattenedItems(),
  }

  createEffect(
    () => props.actionsRef,
    (actionsRef) => {
      if (typeof actionsRef === 'function') {
        actionsRef(actions)
      }
    },
  )

  const renderItem = (item: TreeItemInstance<T>): JSX.Element => {
    const custom = props.renderItem
    return custom ? custom(item) : <DefaultTreeItem item={item} />
  }

  const state: TreeRootState = {
    get selectionMode() {
      return treeState.selectionMode()
    },
    get checkable() {
      return Boolean(props.checkable)
    },
  }

  const elementProps = omit(
    props,
    'items',
    'getKey',
    'getChildren',
    'getItemLabel',
    'isItemDisabled',
    'isLeaf',
    'loadChildren',
    'onLoadChildrenSuccess',
    'onLoadChildrenError',
    'expandedKeys',
    'defaultExpandedKeys',
    'onExpandedKeysChange',
    'expandOnClick',
    'selectionMode',
    'selectedKeys',
    'defaultSelectedKeys',
    'onSelectedKeysChange',
    'checkable',
    'checkCascade',
    'checkedKeys',
    'defaultCheckedKeys',
    'onCheckedKeysChange',
    'typeahead',
    'onAction',
    'keepMounted',
    'renderItem',
    'actionsRef',
    'ref',
    'children',
  )

  return (
    <TreeRootProvider
      value={{
        state: treeState,
        keepMounted: () => Boolean(props.keepMounted),
        renderItem,
      }}
    >
      <Render
        defaultTag="ul"
        state={state}
        role="tree"
        aria-multiselectable={treeState.selectionMode() === 'multiple' ? 'true' : undefined}
        {...elementProps}
        ref={[props.ref, setRootElement]}
        data-selection-mode={treeState.selectionMode()}
        data-checkable={props.checkable ? '' : undefined}
      >
        <For each={treeState.rootItems()}>{(item) => renderItem(item)}</For>
        {props.children}
      </Render>
    </TreeRootProvider>
  )
}

export namespace TreeRoot {
  export type Props<T = unknown> = TreeRootProps<T>
  export type State = TreeRootState
  export type Actions<T = unknown> = TreeRootActions<T>
  export type ItemInstance<T = unknown> = TreeItemInstance<T>
  export type SelectionMode = TreeSelectionMode
  export type CheckedState = TreeCheckedState
  export type ChangeEventReason = TreeRootChangeEventReason
  export type ChangeEventDetails = TreeRootChangeEventDetails
}
