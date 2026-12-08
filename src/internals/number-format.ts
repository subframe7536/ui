export function serializeSortedOptions(options?: object): string {
  if (!options) {
    return ''
  }
  const entries = Object.entries(options)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  return JSON.stringify(entries)
}

export function stringifyLocale(locale?: Intl.LocalesArgument): string {
  if (Array.isArray(locale)) {
    return locale.map((value) => stringifyLocale(value)).join(',')
  }

  if (locale === undefined || locale === null) {
    return ''
  }

  return String(locale)
}

const MAX_FORMATTER_CACHE_SIZE = 200
const formatterCache = new Map<string, Intl.NumberFormat>()
let defaultFormatter: Intl.NumberFormat | undefined

export function getNumberFormatter(
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  if (locale === undefined && options === undefined) {
    defaultFormatter ??= new Intl.NumberFormat()
    return defaultFormatter
  }

  const cacheKey = `${stringifyLocale(locale)}|${serializeSortedOptions(options)}`
  const cachedFormatter = formatterCache.get(cacheKey)

  if (cachedFormatter) {
    formatterCache.delete(cacheKey)
    formatterCache.set(cacheKey, cachedFormatter)
    return cachedFormatter
  }

  const formatter = new Intl.NumberFormat(locale, options)
  if (formatterCache.size >= MAX_FORMATTER_CACHE_SIZE) {
    const firstKey = formatterCache.keys().next().value
    if (firstKey !== undefined) {
      formatterCache.delete(firstKey)
    }
  }
  formatterCache.set(cacheKey, formatter)

  return formatter
}

export function formatNumber(
  value: number | null | undefined,
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): string {
  if (value === undefined || value === null) {
    return ''
  }
  return getNumberFormatter(locale, options).format(value)
}

/**
 * Formats a range value with `format` when provided, otherwise as a percentage of the range.
 * Returns an empty string while the value or percentage is nullish.
 */
export function formatRangeValue(
  value: number | null | undefined,
  percentageValue: number | null | undefined,
  locale: Intl.LocalesArgument | undefined,
  format: Intl.NumberFormatOptions | undefined,
): string {
  if (
    value === undefined ||
    value === null ||
    percentageValue === undefined ||
    percentageValue === null
  ) {
    return ''
  }

  return format
    ? getNumberFormatter(locale, format).format(value)
    : getNumberFormatter(locale, { style: 'percent' }).format(percentageValue / 100)
}
