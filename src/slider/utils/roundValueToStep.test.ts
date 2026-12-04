import { describe, expect, it } from 'vitest'

import { getDecimalPrecision, roundValueToStep } from './roundValueToStep'

describe('roundValueToStep', () => {
  it('computes decimal precision for integers, decimals, and scientific notation', () => {
    expect(getDecimalPrecision(0)).toBe(0)
    expect(getDecimalPrecision(5)).toBe(0)
    expect(getDecimalPrecision(0.25)).toBe(2)
    expect(getDecimalPrecision(0.00000001)).toBe(8)
  })

  it('rounds values to nearest step relative to min', () => {
    expect(roundValueToStep(23, 5, 0)).toBe(25)
    expect(roundValueToStep(22, 5, 0)).toBe(20)
    expect(roundValueToStep(0.34, 0.1, 0)).toBe(0.3)
    expect(roundValueToStep(4, 3, 2)).toBe(5)
  })
})
