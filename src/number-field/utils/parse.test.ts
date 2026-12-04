import { describe, expect, it } from 'vitest'

import {
  getAllFormatParts,
  getFormatParts,
  getLocaleDigits,
  getNumberLocaleDetails,
  isNumeralChar,
  parseNumber,
} from './parse'

describe('number-field parse utils', () => {
  it('parses standard en-US numbers with grouping and decimals', () => {
    expect(parseNumber('1,234.56', 'en-US')).toBe(1234.56)
    expect(parseNumber('-42.5', 'en-US')).toBe(-42.5)
    expect(parseNumber('+99', 'en-US')).toBe(99)
    expect(parseNumber('0', 'en-US')).toBe(0)
  })

  it('parses de-DE and fr-FR localized numbers', () => {
    expect(parseNumber('1.234,56', 'de-DE')).toBe(1234.56)
    expect(parseNumber('1\u00a0234,56', 'fr-FR')).toBe(1234.56)
    expect(parseNumber('1 234,56', 'fr-FR')).toBe(1234.56)
  })

  it('parses currency and accounting negative formats', () => {
    expect(parseNumber('$1,234.50', 'en-US', { style: 'currency', currency: 'USD' })).toBe(1234.5)
    expect(
      parseNumber('($50.25)', 'en-US', {
        style: 'currency',
        currency: 'USD',
        currencySign: 'accounting',
      }),
    ).toBe(-50.25)
    expect(
      parseNumber('($50.25', 'en-US', {
        style: 'currency',
        currency: 'USD',
        currencySign: 'accounting',
      }),
    ).toBe(-50.25)
  })

  it('parses percent, permille, and unit formats', () => {
    expect(parseNumber('50%', 'en-US', { style: 'percent' })).toBe(0.5)
    expect(parseNumber('25‰', 'en-US')).toBe(0.025)
    expect(parseNumber('100%', 'en-US', { style: 'unit', unit: 'percent' })).toBe(100)
    expect(parseNumber('12 km/h', 'en-US', { style: 'unit', unit: 'kilometer-per-hour' })).toBe(12)
  })

  it('parses Arabic-Indic, Persian, Han, and fullwidth numerals', () => {
    expect(parseNumber('١٢٣')).toBe(123)
    expect(parseNumber('۱۲۳')).toBe(123)
    expect(parseNumber('一二三')).toBe(123)
    expect(parseNumber('１２３．４５', 'en-US')).toBe(123.45)
  })

  it('handles unicode minus/plus signs and trailing signs', () => {
    expect(parseNumber('−15', 'en-US')).toBe(-15)
    expect(parseNumber('15-', 'en-US')).toBe(-15)
    expect(parseNumber('＋20', 'en-US')).toBe(20)
  })

  it('returns null for Infinity or unparseable strings', () => {
    expect(parseNumber('Infinity', 'en-US')).toBeNull()
    expect(parseNumber('-Infinity', 'en-US')).toBeNull()
    expect(parseNumber('∞', 'en-US')).toBeNull()
    expect(parseNumber('abc', 'en-US')).toBeNull()
    expect(parseNumber('', 'en-US')).toBeNull()
  })

  it('detects numeral characters and locale metadata', () => {
    expect(isNumeralChar('5')).toBe(true)
    expect(isNumeralChar('٥')).toBe(true)
    expect(isNumeralChar('三')).toBe(true)
    expect(isNumeralChar('a')).toBe(false)

    expect(getNumberLocaleDetails('en-US').decimal).toBe('.')
    expect(getNumberLocaleDetails('de-DE').decimal).toBe(',')
    expect(getLocaleDigits('en-US')).toEqual(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'])
    expect(getFormatParts('en-US').length).toBeGreaterThan(0)
    expect(getAllFormatParts('en-US').length).toBeGreaterThan(0)
  })
})
