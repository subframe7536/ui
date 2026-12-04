import { describe, expect, it } from 'vitest'

import { getPushedThumbValues } from './getPushedThumbValues'

describe('getPushedThumbValues', () => {
  it('pushes upper neighbor when moving lower thumb past it', () => {
    expect(getPushedThumbValues([20, 40], 0, 50, 0, 100, 1, 0)).toEqual([50, 50])
    expect(getPushedThumbValues([20, 40], 0, 50, 0, 100, 1, 10)).toEqual([50, 60])
  })

  it('pushes lower neighbor when moving upper thumb below it', () => {
    expect(getPushedThumbValues([40, 60], 1, 30, 0, 100, 1, 0)).toEqual([30, 30])
    expect(getPushedThumbValues([40, 60], 1, 30, 0, 100, 1, 10)).toEqual([20, 30])
  })

  it('respects min and max boundaries with minStepsBetweenValues', () => {
    expect(getPushedThumbValues([20, 40, 60], 0, 95, 0, 100, 1, 10)).toEqual([80, 90, 100])
    expect(getPushedThumbValues([20, 40, 60], 2, 5, 0, 100, 1, 10)).toEqual([0, 10, 20])
  })
})
