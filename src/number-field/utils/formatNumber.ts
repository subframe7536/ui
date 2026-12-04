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

const cache = new Map<string, Intl.NumberFormat>()

export function getFormatter(
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const optionsString = JSON.stringify({ locale: stringifyLocale(locale), options })
  const cachedFormatter = cache.get(optionsString)

  if (cachedFormatter) {
    return cachedFormatter
  }

  const formatter = new Intl.NumberFormat(locale, options)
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
