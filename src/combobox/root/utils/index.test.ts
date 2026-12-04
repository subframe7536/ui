import { describe, expect, it } from 'vitest'

import { getFilter } from '../../../internals/filter'

import {
  createCollatorItemFilter,
  createSingleSelectionCollatorFilter,
  getComboboxPopupId,
} from './index'

describe('combobox root utils', () => {
  it('derives popup id from root id', () => {
    expect(getComboboxPopupId('cb-1')).toBe('cb-1-popup')
    expect(getComboboxPopupId(null)).toBeUndefined()
    expect(getComboboxPopupId(undefined)).toBeUndefined()
  })

  it('filters items case-insensitively with createCollatorItemFilter', () => {
    const filter = createCollatorItemFilter(getFilter())
    expect(filter('Apple', 'app')).toBe(true)
    expect(filter('Apple', 'xyz')).toBe(false)
    expect(filter(null, 'a')).toBe(false)
  })

  it('keeps all items visible when query matches selected value in single mode', () => {
    const filter = createSingleSelectionCollatorFilter(getFilter(), undefined, 'Apple')
    expect(filter('Banana', 'apple')).toBe(true)
    expect(filter('Banana', 'app')).toBe(false)
    expect(filter('Apple', 'app')).toBe(true)
  })
})
