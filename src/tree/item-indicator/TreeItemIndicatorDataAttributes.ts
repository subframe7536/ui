export enum TreeItemIndicatorDataAttributes {
  /**
   * Present when the owning branch item is open.
   */
  open = 'data-open',
  /**
   * Present when the owning branch item is closed.
   */
  closed = 'data-closed',
  /**
   * Present when the owning item has no children and cannot load any.
   */
  leaf = 'data-leaf',
  /**
   * Present while a lazy branch item is loading its children.
   */
  loading = 'data-loading',
  /**
   * Present when the owning item is disabled.
   */
  disabled = 'data-disabled',
}
