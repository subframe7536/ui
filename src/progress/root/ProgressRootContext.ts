import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { ProgressRootState, ProgressStatus } from './ProgressRoot'

const numberFormatCache = new Map<string, Intl.NumberFormat>()

function stringifyLocale(locale?: Intl.LocalesArgument): string {
  if (Array.isArray(locale)) {
    return locale.map((value) => stringifyLocale(value)).join(',')
  }

  if (locale === undefined || locale === null) {
    return ''
  }

  return String(locale)
}

function getNumberFormatter(
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const cacheKey = JSON.stringify({ locale: stringifyLocale(locale), options })
  const cached = numberFormatCache.get(cacheKey)
  if (cached) {
    return cached
  }

  const formatter = new Intl.NumberFormat(locale, options)
  numberFormatCache.set(cacheKey, formatter)
  return formatter
}

/**
 * Formats the value with `format` when provided, otherwise as a percentage of the range.
 * Returns an empty string while the value is unknown.
 *
 * @internal
 */
export function formatRangeValue(
  value: number | null,
  percentageValue: number | null,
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

export interface ProgressRootContextValue {
  /**
   * The value clamped to the range. `null` while the progress is indeterminate.
   */
  clampedValue: Accessor<number | null>
  format: Accessor<Intl.NumberFormatOptions | undefined>
  locale: Accessor<Intl.LocalesArgument | undefined>
  /**
   * The value normalized to a `0`–`100` percentage of the range, clamped to those bounds.
   * `null` while the progress is indeterminate.
   */
  percentageValue: Accessor<number | null>
  /**
   * Value of the component.
   */
  value: Accessor<number | null>
  /**
   * The formatted value string, or an empty string while indeterminate.
   */
  formattedValue: Accessor<string>
  /**
   * The current status of the progress bar.
   */
  status: Accessor<ProgressStatus>
  /**
   * The `id` of the associated label element.
   */
  labelId: Accessor<string | undefined>
  /**
   * Updates the `id` of the associated label element.
   */
  setLabelId: Setter<string | undefined>
  /**
   * Returns the current component state.
   */
  state: () => ProgressRootState
}

/**
 * @internal
 */
export const [ProgressRootProvider, useProgressRootContext] =
  createContextProvider<ProgressRootContextValue>('ProgressRoot')
