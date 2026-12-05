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

  it('returns a clamped single-element array when range is true with one thumb', () => {
    expect(getSliderValue(50, 0, 0, 100, true, [20])).toEqual([50])
    expect(getSliderValue(-5, 0, 0, 100, true, [20])).toEqual([0])
    expect(getSliderValue(120, 0, 0, 100, true, [20])).toEqual([100])
  })

  it('bounds the middle thumb in a three-thumb slider to both neighbors', () => {
    expect(getSliderValue(10, 1, 0, 100, true, [20, 50, 80])).toEqual([20, 20, 80])
    expect(getSliderValue(95, 1, 0, 100, true, [20, 50, 80])).toEqual([20, 80, 80])
    expect(getSliderValue(65, 1, 0, 100, true, [20, 50, 80])).toEqual([20, 65, 80])
  })

  it('handles negative min/max ranges and decimal values', () => {
    expect(getSliderValue(-15.5, 0, -50, -10, false, [-30])).toBe(-15.5)
    expect(getSliderValue(-5, 0, -50, -10, false, [-30])).toBe(-10)
    expect(getSliderValue(-35.25, 0, -50, -10, true, [-40, -20])).toEqual([-35.25, -20])
  })

  it('does not mutate the input values array', () => {
    const input = [20, 60]
    const result = getSliderValue(45, 0, 0, 100, true, input)
    expect(result).toEqual([45, 60])
    expect(input).toEqual([20, 60])
  })
})
