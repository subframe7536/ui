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

export function asc(a: number, b: number): number {
  return a - b
}

export function getMidpoint(element: HTMLElement, vertical: boolean): number {
  const rect = element.getBoundingClientRect()
  return vertical ? (rect.top + rect.bottom) / 2 : (rect.left + rect.right) / 2
}
