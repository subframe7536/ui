export enum TreeItemContentDataAttributes {
  /**
   * Present when the branch item is open.
   */
  open = 'data-open',
  /**
   * Present when the branch item is closed.
   */
  closed = 'data-closed',
  /**
   * Present when the item is selected.
   */
  selected = 'data-selected',
  /**
   * Present when the item's check state is `'checked'`.
   */
  checked = 'data-checked',
  /**
   * Present when the item's check state is `'indeterminate'`.
   */
  indeterminate = 'data-indeterminate',
  /**
   * Present when the item is disabled.
   */
  disabled = 'data-disabled',
  /**
   * Present when the item has no children and cannot load any.
   */
  leaf = 'data-leaf',
  /**
   * Present while a lazy branch item is loading its children.
   */
  loading = 'data-loading',
  /**
   * Present when the item currently holds focus within the tree.
   */
  focused = 'data-focused',
}
