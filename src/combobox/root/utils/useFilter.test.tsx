import { describe, expect, it } from 'vitest'

import { Combobox } from '../../index'

describe('Combobox.useFilter', () => {
  it('matches items using contains, startsWith, and endsWith', () => {
    const filter = Combobox.useFilter()
    expect(filter.contains('Pineapple', 'apple')).toBe(true)
    expect(filter.startsWith('Pineapple', 'pine')).toBe(true)
    expect(filter.endsWith('Pineapple', 'apple')).toBe(true)
    expect(filter.startsWith('Pineapple', 'apple')).toBe(false)
  })

  it('keeps all items matching when single selection value equals query', () => {
    const filter = Combobox.useFilter({ value: 'Apple' })
    expect(filter.contains('Banana', 'Apple')).toBe(true)
    expect(filter.contains('Banana', 'App')).toBe(false)
  })
})
