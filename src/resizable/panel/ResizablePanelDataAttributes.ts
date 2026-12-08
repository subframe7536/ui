export enum ResizablePanelDataAttributes {
  /**
   * Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`).
   */
  orientation = 'data-orientation',
  /**
   * Present when a collapsible panel is currently collapsed to its `collapsedSize`.
   */
  collapsed = 'data-collapsed',
  /**
   * Present when a collapsible panel is currently expanded.
   */
  expanded = 'data-expanded',
  /**
   * Present while a handle drag is actively resizing panels in the group.
   */
  resizing = 'data-resizing',
  /**
   * Present while the panel is transitioning after a collapse or expand toggle.
   */
  transitioning = 'data-transitioning',
}
