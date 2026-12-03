import { describe, expect, it } from 'vitest'

import { getSafeAreaPolygon, isPointInPolygon } from './safe-polygon'

function rect(left: number, top: number, width: number, height: number): DOMRectReadOnly {
  return {
    x: left,
    y: top,
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    toJSON: () => ({}),
  }
}

describe('safe-polygon', () => {
  it('includes points traveling diagonally from anchor to bottom floating popup', () => {
    const anchor = rect(100, 100, 40, 20)
    const floating = rect(60, 140, 160, 100)
    const polygon = getSafeAreaPolygon('bottom', anchor, floating, [120, 115], 2)

    // Midpoint traveling diagonally from anchor toward the wider floating popup
    expect(isPointInPolygon([95, 130], polygon)).toBe(true)
    // Inside the floating popup
    expect(isPointInPolygon([140, 180], polygon)).toBe(true)
    // Far outside to the left
    expect(isPointInPolygon([10, 130], polygon)).toBe(false)
    // Above the anchor
    expect(isPointInPolygon([120, 50], polygon)).toBe(false)
  })

  it('includes points traveling from trigger to right-side submenu', () => {
    const anchor = rect(100, 100, 80, 30)
    const floating = rect(190, 60, 120, 180)
    const polygon = getSafeAreaPolygon('right', anchor, floating, [175, 115], 2)

    expect(isPointInPolygon([185, 135], polygon)).toBe(true)
    expect(isPointInPolygon([240, 200], polygon)).toBe(true)
    expect(isPointInPolygon([50, 115], polygon)).toBe(false)
  })
})
