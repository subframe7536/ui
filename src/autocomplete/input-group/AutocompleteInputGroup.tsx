import type { JSX } from '@solidjs/web'

import { ComboboxInputGroup } from '../../combobox/input-group/ComboboxInputGroup'
import type { FieldRootState } from '../../internals/field-root-context'
import type { BaseUIComponentProps, Side } from '../../internals/types'

export interface AutocompleteInputGroupState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the corresponding popup is open.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the component should ignore user edits.
   */
  readOnly: boolean
  /**
   * Indicates which side the corresponding popup is positioned relative to its anchor.
   */
  popupSide: Side | null
  /**
   * Present when the corresponding items list is empty.
   */
  listEmpty: boolean
}

export interface AutocompleteInputGroupProps extends BaseUIComponentProps<
  'div',
  AutocompleteInputGroupState
> {}

/**
 * A wrapper for the input and its associated controls.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete)
 */
const BaseAutocompleteInputGroup = ComboboxInputGroup as (
  props: AutocompleteInputGroupProps,
) => JSX.Element

export function AutocompleteInputGroup(props: AutocompleteInputGroupProps): JSX.Element {
  return BaseAutocompleteInputGroup(props)
}

export namespace AutocompleteInputGroup {
  export type State = AutocompleteInputGroupState
  export type Props = AutocompleteInputGroupProps
}
