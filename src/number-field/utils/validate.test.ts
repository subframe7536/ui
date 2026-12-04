import { describe, expect, it } from 'vitest'

import {
  hasNumberFormatRoundingOptions,
  removeFloatingPointErrors,
  toValidatedNumber,
} from './validate'

describe('number-field validate utils', () => {
  it('detects rounding options in Intl.NumberFormatOptions', () => {
    expect(hasNumberFormatRoundingOptions(undefined)).toBe(false)
    expect(hasNumberFormatRoundingOptions({ style: 'currency', currency: 'USD' })).toBe(false)
    expect(hasNumberFormatRoundingOptions({ maximumFractionDigits: 2 })).toBe(true)
    expect(hasNumberFormatRoundingOptions({ minimumFractionDigits: 1 })).toBe(true)
    expect(hasNumberFormatRoundingOptions({ maximumSignificantDigits: 3 })).toBe(true)
  })

  it('cleans binary floating-point noise without rounding options', () => {
    expect(removeFloatingPointErrors(0.1 + 0.2)).toBe(0.3)
    expect(removeFloatingPointErrors(0.7 + 0.1)).toBe(0.8)
    expect(removeFloatingPointErrors(Number.NaN)).toBeNaN()
  })

  it('rounds according to explicit Intl.NumberFormatOptions', () => {
    expect(removeFloatingPointErrors(1.236, { maximumFractionDigits: 2 })).toBe(1.24)
    expect(removeFloatingPointErrors(0.126, { style: 'percent', maximumFractionDigits: 0 })).toBe(
      0.13,
    )
  })

  it('validates, clamps, and snaps numbers accurately', () => {
    expect(toValidatedNumber(null, 1, 0, 10, 0, undefined, false, false, true)).toBeNull()

    // Clamping
    expect(toValidatedNumber(15, undefined, 0, 10, 0, undefined, false, false, true)).toBe(10)
    expect(toValidatedNumber(-5, undefined, 0, 10, 0, undefined, false, false, true)).toBe(0)

    // Out-of-range allowed
    expect(toValidatedNumber(15, undefined, 0, 10, 0, undefined, false, false, false)).toBe(15)

    // Directional snapOnStep
    expect(toValidatedNumber(2.3 + 1, 1, 0, 10, 0, undefined, true, false, true)).toBe(3)
    expect(toValidatedNumber(2.3 - 1, -1, 0, 10, 0, undefined, true, false, true)).toBe(2)

    // Small step snaps to nearest
    expect(toValidatedNumber(1.16, 0.1, 0, 10, 0, undefined, true, true, true)).toBe(1.2)
  })
})
