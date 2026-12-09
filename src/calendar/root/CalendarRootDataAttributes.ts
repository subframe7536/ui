export enum CalendarRootDataAttributes {
  /**
   * Indicates the active selection mode (`'single'`, `'multiple'`, or `'range'`).
   */
  mode = 'data-mode',
  /**
   * Indicates the active drill-down view (`'day'`, `'month'`, or `'year'`).
   */
  view = 'data-view',
  /**
   * Present when the calendar is disabled.
   */
  disabled = 'data-disabled',
  /**
   * Present when the calendar is read-only.
   */
  readonly = 'data-readonly',
  /**
   * Present when the surrounding field is valid.
   */
  valid = 'data-valid',
  /**
   * Present when the surrounding field is invalid.
   */
  invalid = 'data-invalid',
  /**
   * Present when the surrounding field has been touched.
   */
  touched = 'data-touched',
  /**
   * Present when the calendar value has changed from its initial value.
   */
  dirty = 'data-dirty',
  /**
   * Present when the calendar has a selected value.
   */
  filled = 'data-filled',
  /**
   * Present when a focusable control inside the calendar has focus.
   */
  focused = 'data-focused',
}
