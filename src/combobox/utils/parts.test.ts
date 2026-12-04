import { describe, expect, it } from 'vitest'

import { getChipNavigationKeys, getIndexAfterChipRemoval } from './parts'

describe('combobox part utils', () => {
  it('returns direction-aware chip navigation keys', () => {
    expect(getChipNavigationKeys('ltr')).toEqual(['ArrowLeft', 'ArrowRight'])
    expect(getChipNavigationKeys('rtl')).toEqual(['ArrowRight', 'ArrowLeft'])
  })

  it('computes next chip index after removal', () => {
    expect(getIndexAfterChipRemoval(0, 1)).toBeUndefined()
    expect(getIndexAfterChipRemoval(0, 3)).toBe(0)
    expect(getIndexAfterChipRemoval(2, 3)).toBe(1)
  })
})
