export enum TreeGroupDataAttributes {
  /**
   * Present when the owning branch item is open.
   */
  open = 'data-open',
  /**
   * Present when the owning branch item is closed.
   */
  closed = 'data-closed',
  /**
   * Present when the owning branch item is disabled.
   */
  disabled = 'data-disabled',
  /**
   * Present when the group begins animating in.
   */
  startingStyle = 'data-starting-style',
  /**
   * Present when the group is animating out.
   */
  endingStyle = 'data-ending-style',
}
