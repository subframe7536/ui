export enum TreeItemTriggerDataAttributes {
  /**
   * Present when the owning branch item is expanded.
   */
  expanded = 'data-expanded',
  /**
   * Present when the owning item is a leaf with no children.
   */
  leaf = 'data-leaf',
  /**
   * Present while the owning lazy branch is loading its children.
   */
  loading = 'data-loading',
  /**
   * Present when the owning item is disabled.
   */
  disabled = 'data-disabled',
}
