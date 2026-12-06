function stringifyLocale(locale?: Intl.LocalesArgument): string | undefined {
  if (locale === undefined || locale === null) {
    return undefined
  }
  if (typeof locale === 'string') {
    return locale
  }
  if (Array.isArray(locale)) {
    return locale.map(String).join(',')
  }
  return String(locale)
}

const MAX_FORMATTER_CACHE_SIZE = 200
const cache = new Map<string, Intl.NumberFormat>()
let defaultFormatter: Intl.NumberFormat | undefined

export function getFormatter(
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  if (locale === undefined && options === undefined) {
    defaultFormatter ??= new Intl.NumberFormat()
    return defaultFormatter
  }

  const optionsString = JSON.stringify({ locale: stringifyLocale(locale), options })
  const cachedFormatter = cache.get(optionsString)

  if (cachedFormatter) {
    return cachedFormatter
  }

  const formatter = new Intl.NumberFormat(locale, options)
  if (cache.size >= MAX_FORMATTER_CACHE_SIZE) {
    const firstKey = cache.keys().next().value
    if (firstKey !== undefined) {
      cache.delete(firstKey)
    }
  }
  cache.set(optionsString, formatter)

  return formatter
}

export function formatNumber(
  value: number | null,
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): string {
  if (value === undefined || value === null) {
    return ''
  }
  return getFormatter(locale, options).format(value)
}

export function clamp(
  val: number,
  min = Number.MIN_SAFE_INTEGER,
  max = Number.MAX_SAFE_INTEGER,
): number {
  return Math.min(Math.max(val, min), max)
}
