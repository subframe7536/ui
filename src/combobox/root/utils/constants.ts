import { REASONS } from '../../../internals/reasons'

export const NO_ACTIVE_VALUE = Symbol('none')

export const INITIAL_LAST_HIGHLIGHT: { value: any; index: number } = {
  value: NO_ACTIVE_VALUE,
  index: -1,
} as const

export const COMBOBOX_REASONS = {
  ...REASONS,
  chipRemovePress: 'chip-remove-press',
  inputPress: 'input-press',
  focus: 'focus',
} as const

export type ComboboxReason = (typeof COMBOBOX_REASONS)[keyof typeof COMBOBOX_REASONS]
