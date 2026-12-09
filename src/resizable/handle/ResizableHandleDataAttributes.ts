export enum ResizableHandleDataAttributes {
  /**
   * Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`).
   */
  orientation = 'data-orientation',
  /**
   * Present when the handle is disabled.
   */
  disabled = 'data-disabled',
  /**
   * Present when the handle is hovered, focused, cross-hovered, or being dragged.
   */
  active = 'data-active',
  /**
   * Present while a pointer drag on this handle is in progress.
   */
  dragging = 'data-dragging',
  /**
   * Present when hovering a nested intersection junction involving this handle.
   */
  cross = 'data-cross',
  /**
   * Present when the collapsible neighbor toggled by this handle is currently collapsed.
   */
  collapsed = 'data-collapsed',
}
