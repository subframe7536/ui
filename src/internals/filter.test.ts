import { describe, expect, it } from 'vitest'

import { createFilter, getFilter, useFilter } from './filter'

describe('getFilter', () => {
  it('caches different locales separately', () => {
    const filter1 = getFilter({ locale: new Intl.Locale('fr-FR') })
    const filter2 = getFilter({ locale: new Intl.Locale('en-US') })

    expect(filter1).not.toBe(filter2)
  })

  it('caches equivalent locale inputs', () => {
    const filter1 = getFilter({ locale: new Intl.Locale('fr-FR') })
    const filter2 = getFilter({ locale: 'fr-FR' })

    expect(filter1).toBe(filter2)
  })

  it('matches locale-aware substrings without accent sensitivity', () => {
    const { contains } = getFilter({ locale: 'en-US' })

    expect(contains('Résumé', 'resume')).toBe(true)
  })

  it('supports startsWith, endsWith, empty queries, and custom itemToString', () => {
    const filter = createFilter({ locale: 'en-US' })
    const item = { id: 1, name: 'Café Latte' }
    const itemToString = (entry: typeof item) => entry.name

    expect(filter).toBe(useFilter({ locale: 'en-US' }))

    expect(filter.contains(item, '', itemToString)).toBe(true)
    expect(filter.startsWith(item, '', itemToString)).toBe(true)
    expect(filter.endsWith(item, '', itemToString)).toBe(true)

    expect(filter.contains(item, 'latte', itemToString)).toBe(true)
    expect(filter.contains(item, 'mocha', itemToString)).toBe(false)

    expect(filter.startsWith(item, 'cafe', itemToString)).toBe(true)
    expect(filter.startsWith(item, 'latte', itemToString)).toBe(false)

    expect(filter.endsWith(item, 'latte', itemToString)).toBe(true)
    expect(filter.endsWith(item, 'cafe', itemToString)).toBe(false)
    expect(filter.endsWith('ab', 'abc')).toBe(false)
  })
})
