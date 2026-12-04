import { describe, expect, it } from 'vitest'

import { getSliderValue } from './getSliderValue'

describe('getSliderValue', () => {
  it('clamps single slider values within min and max', () => {
    expect(getSliderValue(50, 0, 0, 100, false, [20])).toBe(50)
    expect(getSliderValue(-10, 0, 0, 100, false, [20])).toBe(0)
    expect(getSliderValue(150, 0, 0, 100, false, [20])).toBe(100)
  })

  it('bounds range slider thumb values to neighbor values', () => {
    expect(getSliderValue(70, 0, 0, 100, true, [20, 60])).toEqual([60, 60])
    expect(getSliderValue(10, 1, 0, 100, true, [20, 60])).toEqual([20, 20])
    expect(getSliderValue(40, 0, 0, 100, true, [20, 60])).toEqual([40, 60])
  })
})
