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

  it('pushes lower neighbor when dragging upper thumb down with "push"', () => {
    const result = resolveThumbCollision('push', [40, 60], [40, 60], [40, 60], 1, 20, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [15, 20],
      thumbIndex: 1,
      didSwap: false,
    })
  })

  it('clamps pushed thumbs at min and max boundaries', () => {
    const upper = resolveThumbCollision(
      'push',
      [20, 40, 60],
      [20, 40, 60],
      [20, 40, 60],
      0,
      95,
      0,
      100,
      1,
      10,
    )
    expect(upper).toEqual({
      value: [80, 90, 100],
      thumbIndex: 0,
      didSwap: false,
    })

    const lower = resolveThumbCollision(
      'push',
      [20, 40, 60],
      [20, 40, 60],
      [20, 40, 60],
      2,
      5,
      0,
      100,
      1,
      10,
    )
    expect(lower).toEqual({
      value: [0, 10, 20],
      thumbIndex: 2,
      didSwap: false,
    })
  })

  it('blocks crossing when behavior is "none" moving right', () => {
    const result = resolveThumbCollision('none', [20, 40], [20, 40], [20, 40], 0, 60, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [35, 40],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('blocks crossing when behavior is "none" moving left', () => {
    const result = resolveThumbCollision('none', [20, 40], [20, 40], [20, 40], 1, 10, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [20, 25],
      thumbIndex: 1,
      didSwap: false,
    })
  })

  it('allows free movement within neighbor bounds when behavior is "none"', () => {
    const result = resolveThumbCollision('none', [20, 80], [20, 80], [20, 80], 0, 50, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [50, 80],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('swaps active thumb index when behavior is "swap" moving right', () => {
    const result = resolveThumbCollision('swap', [20, 40], [20, 40], [20, 40], 0, 55, 0, 100, 1, 0)
    expect(result).toEqual({
      value: [40, 55],
      thumbIndex: 1,
      didSwap: true,
    })
  })

  it('swaps active thumb index when behavior is "swap" moving left', () => {
    const result = resolveThumbCollision('swap', [40, 60], [40, 60], [40, 60], 1, 25, 0, 100, 1, 0)
    expect(result).toEqual({
      value: [25, 40],
      thumbIndex: 0,
      didSwap: true,
    })
  })

  it('swaps while respecting minStepsBetweenValues', () => {
    const result = resolveThumbCollision('swap', [20, 40], [20, 40], [20, 40], 0, 60, 0, 100, 1, 5)
    expect(result).toEqual({
      value: [35, 60],
      thumbIndex: 1,
      didSwap: true,
    })
  })

  it('does not swap when movement does not reach neighbor in "swap" mode', () => {
    const result = resolveThumbCollision('swap', [20, 60], [20, 60], [20, 60], 0, 45, 0, 100, 1, 0)
    expect(result).toEqual({
      value: [45, 60],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('handles three-thumb swap without violating outer neighbor bounds', () => {
    const result = resolveThumbCollision(
      'swap',
      [10, 40, 80],
      [10, 40, 80],
      [10, 40, 80],
      0,
      50,
      0,
      100,
      1,
      5,
    )
    expect(result).toEqual({
      value: [35, 50, 80],
      thumbIndex: 1,
      didSwap: true,
    })
  })

  it('handles single-thumb sliders without collision across all behaviors', () => {
    expect(resolveThumbCollision('push', [20], [20], [20], 0, 55, 0, 100, 1, 0)).toEqual({
      value: 55,
      thumbIndex: 0,
      didSwap: false,
    })
    expect(resolveThumbCollision('none', [20], [20], [20], 0, 55, 0, 100, 1, 0)).toEqual({
      value: 55,
      thumbIndex: 0,
      didSwap: false,
    })
    expect(resolveThumbCollision('swap', [20], [20], [20], 0, 55, 0, 100, 1, 0)).toEqual({
      value: 55,
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('falls back to values when currentValues is null or undefined', () => {
    expect(resolveThumbCollision('push', [20, 40], null, null, 0, 50, 0, 100, 1, 0)).toEqual({
      value: [50, 50],
      thumbIndex: 0,
      didSwap: false,
    })
    expect(
      resolveThumbCollision('none', [20, 40], undefined, undefined, 0, 50, 0, 100, 1, 0),
    ).toEqual({
      value: [40, 40],
      thumbIndex: 0,
      didSwap: false,
    })
  })

  it('handles decimal step increments accurately during swap and push', () => {
    const pushRes = resolveThumbCollision(
      'push',
      [0.2, 0.4],
      [0.2, 0.4],
      [0.2, 0.4],
      0,
      0.5,
      0,
      1,
      0.1,
      2,
    )
    expect(pushRes).toEqual({
      value: [0.5, 0.7],
      thumbIndex: 0,
      didSwap: false,
    })

    const swapRes = resolveThumbCollision(
      'swap',
      [0.2, 0.4],
      [0.2, 0.4],
      [0.2, 0.4],
      0,
      0.6,
      0,
      1,
      0.1,
      0,
    )
    expect(swapRes).toEqual({
      value: [0.4, 0.6],
      thumbIndex: 1,
      didSwap: true,
    })
  })
})
