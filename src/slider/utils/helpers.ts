export const SLIDER_REASONS = {
  inputChange: 'input-change',
  trackPress: 'track-press',
  drag: 'drag',
  keyboard: 'keyboard',
  none: 'none',
} as const

export function clamp(
  val: number,
  min = Number.MIN_SAFE_INTEGER,
  max = Number.MAX_SAFE_INTEGER,
): number {
  return Math.min(Math.max(val, min), max)
}

export function valueToPercent(value: number, min: number, max: number): number {
  return ((value - min) * 100) / (max - min)
}

export function areArraysEqual(a: ReadonlyArray<number>, b: ReadonlyArray<number>): boolean {
  if (a.length !== b.length) {
    return false
  }
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) {
      return false
    }
  }
  return true
}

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

const formatterCache = new Map<string, Intl.NumberFormat>()

export function formatSliderNumber(
  value: number | null | undefined,
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): string {
  if (value === undefined || value === null) {
    return ''
  }
  const key = JSON.stringify({ locale: stringifyLocale(locale), options })
  let formatter = formatterCache.get(key)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options)
    formatterCache.set(key, formatter)
  }
  return formatter.format(value)
}
