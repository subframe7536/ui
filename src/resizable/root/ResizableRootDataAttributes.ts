export enum ResizableRootDataAttributes {
  /**
   * Indicates the layout axis of the resizable group (`'horizontal'` or `'vertical'`).
   */
  orientation = 'data-orientation',
  /**
   * Present when the resizable group is disabled.
   */
  disabled = 'data-disabled',
  /**
   * Present while a handle drag is actively resizing panels in the group.
   */
  resizing = 'data-resizing',
}
