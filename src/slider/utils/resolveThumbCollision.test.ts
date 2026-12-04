import { describe, expect, it } from 'vitest'

import { resolveThumbCollision } from './resolveThumbCollision'

describe('resolveThumbCollision', () => {
  it('pushes neighboring thumbs when behavior is "push"', () => {
    const result = resolveThumbCollision('push', [20, 40], [20, 40], [20, 40], 0, 60, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [60, 65],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('blocks crossing when behavior is "none"', () => {
    const result = resolveThumbCollision('none', [20, 40], [20, 40], [20, 40], 0, 60, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [35, 40],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('swaps active thumb index when behavior is "swap"', () => {
    const result = resolveThumbCollision('swap', [20, 40], [20, 40], [20, 40], 0, 55, 0, 100, 1, 0)
    expect(result).toEqual({
      value: [40, 55],
      thumbIndex: 1,
      didSwap: true,
    })
  })

  it('handles single-thumb sliders without collision', () => {
    const result = resolveThumbCollision('push', [20], [20], [20], 0, 55, 0, 100, 1, 0)
    expect(result).toEqual({
      value: 55,
      thumbIndex: 0,
      didSwap: false,
    })
  })
})
