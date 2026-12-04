import { describe, expect, it, vi } from 'vitest'

import { getViewportRect } from './getViewportRect'

describe('getViewportRect', () => {
  it('computes bounds around scrubAreaEl when teleportDistance is specified', () => {
    const el = document.createElement('span')
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 50,
      right: 200,
      bottom: 80,
      width: 100,
      height: 30,
      x: 100,
      y: 50,
      toJSON: () => ({}),
    })

    expect(getViewportRect(40, el)).toEqual({
      left: 80,
      top: 30,
      right: 220,
      bottom: 100,
    })
  })

  it('falls back to documentElement client dimensions when visualViewport is unavailable', () => {
    const el = document.createElement('span')
    const originalVV = window.visualViewport
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: undefined,
    })

    const rect = getViewportRect(undefined, el)
    expect(rect).toEqual({
      left: 0,
      top: 0,
      right: document.documentElement.clientWidth,
      bottom: document.documentElement.clientHeight,
    })

    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: originalVV,
    })
  })

  it('uses visualViewport when available', () => {
    const el = document.createElement('span')
    const originalVV = window.visualViewport
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: { offsetLeft: 10, offsetTop: 20, width: 800, height: 600 },
    })

    expect(getViewportRect(undefined, el)).toEqual({
      left: 10,
      top: 20,
      right: 810,
      bottom: 620,
    })

    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: originalVV,
    })
  })
})
