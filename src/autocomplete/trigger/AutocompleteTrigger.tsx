import type { JSX } from '@solidjs/web'

import { ComboboxTrigger } from '../../combobox/trigger/ComboboxTrigger'
import type { FieldRootState } from '../../internals/field-root-context'
import type { BaseUIComponentProps, NativeButtonProps, Side } from '../../internals/types'

export interface AutocompleteTriggerState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the popup is open.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Indicates which side the corresponding popup is positioned relative to its anchor.
   */
  popupSide: Side | null
  /**
   * Present when the corresponding items list is empty.
   */
  listEmpty: boolean
  /**
   * Whether the component should ignore user edits.
   */
  readOnly: boolean
}

export interface AutocompleteTriggerProps
  extends NativeButtonProps, BaseUIComponentProps<'button', AutocompleteTriggerState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that opens the popup.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete)
 */
const BaseAutocompleteTrigger = ComboboxTrigger as (props: AutocompleteTriggerProps) => JSX.Element

export function AutocompleteTrigger(props: AutocompleteTriggerProps): JSX.Element {
  return BaseAutocompleteTrigger(props)
}

export namespace AutocompleteTrigger {
  export type State = AutocompleteTriggerState
  export type Props = AutocompleteTriggerProps
}
