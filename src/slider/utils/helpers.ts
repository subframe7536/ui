import { formatNumber } from '../../internals/number-format'

export { areArraysEqual } from '../../internals/item-equality'
export { clamp, valueToPercent } from '../../internals/utils'

export const SLIDER_REASONS = {
  inputChange: 'input-change',
  trackPress: 'track-press',
  drag: 'drag',
  keyboard: 'keyboard',
  none: 'none',
} as const

export const formatSliderNumber = formatNumber
