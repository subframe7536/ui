import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { getViewportRect } from './getViewportRect'

describe('getViewportRect', () => {
  let element: HTMLElement

  beforeEach(() => {
    element = document.createElement('span')
    document.body.append(element)
  })

  afterEach(() => {
    element.remove()
  })

  it('pads the element rect by half the teleport distance', () => {
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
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

    expect(getViewportRect(40, element)).toEqual({
      left: 80,
      top: 30,
      right: 220,
      bottom: 100,
    })
  })

  it('collapses to the element rect for a zero teleport distance', () => {
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 50,
      right: 120,
      bottom: 70,
      width: 20,
      height: 20,
      x: 100,
      y: 50,
      toJSON: () => ({}),
    })

    expect(getViewportRect(0, element)).toEqual({
      left: 100,
      top: 50,
      right: 120,
      bottom: 70,
    })
  })

  it('uses visualViewport when available and no teleport distance is set', () => {
    const originalVV = window.visualViewport
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: { offsetLeft: 7, offsetTop: 11, width: 300, height: 400 },
    })

    try {
      expect(getViewportRect(undefined, element)).toEqual({
        left: 7,
        top: 11,
        right: 307,
        bottom: 411,
      })
    } finally {
      Object.defineProperty(window, 'visualViewport', {
        configurable: true,
        value: originalVV,
      })
    }
  })

  it('falls back to documentElement client dimensions when visualViewport is unavailable', () => {
    const originalVV = window.visualViewport
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: undefined,
    })

    try {
      expect(getViewportRect(undefined, element)).toEqual({
        left: 0,
        top: 0,
        right: document.documentElement.clientWidth,
        bottom: document.documentElement.clientHeight,
      })
    } finally {
      Object.defineProperty(window, 'visualViewport', {
        configurable: true,
        value: originalVV,
      })
    }
  })
})
