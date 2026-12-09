export enum TreeIndentGuideDataAttributes {
  /**
   * Zero-based ancestor depth represented by this guide segment.
   */
  depth = 'data-depth',
  /**
   * One-based level of the owning tree item.
   */
  level = 'data-level',
  /**
   * Present when the owning branch item is open.
   */
  open = 'data-open',
  /**
   * Present when the owning branch item is closed.
   */
  closed = 'data-closed',
  /**
   * Present when the owning item is selected.
   */
  selected = 'data-selected',
  /**
   * Present when the owning item is disabled.
   */
  disabled = 'data-disabled',
}
