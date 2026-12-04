import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

const formatterCache = new Map<string, Intl.NumberFormat>()

function stringifyLocale(
  locale: Intl.LocalesArgument | undefined,
): string | Array<string> | undefined {
  if (locale === undefined || locale === null) {
    return undefined
  }
  if (Array.isArray(locale)) {
    return locale.map(String)
  }
  return String(locale)
}

function getFormatter(
  locale?: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const cacheKey = JSON.stringify({ locale: stringifyLocale(locale), options })
  const cached = formatterCache.get(cacheKey)
  if (cached) {
    return cached
  }

  const formatter = new Intl.NumberFormat(locale, options)
  formatterCache.set(cacheKey, formatter)
  return formatter
}

export function clamp(
  val: number,
  min: number = Number.MIN_SAFE_INTEGER,
  max: number = Number.MAX_SAFE_INTEGER,
): number {
  return Math.max(min, Math.min(val, max))
}

export function valueToPercent(value: number, min: number, max: number): number {
  return ((value - min) * 100) / (max - min)
}

/**
 * Formats the value with `format` when provided, otherwise as a percentage of the range.
 */
export function formatRangeValue(
  value: number,
  percentageValue: number,
  locale: Intl.LocalesArgument | undefined,
  format: Intl.NumberFormatOptions | undefined,
): string {
  return format
    ? getFormatter(locale, format).format(value)
    : getFormatter(locale, { style: 'percent' }).format(percentageValue / 100)
}

export interface MeterRootContextValue {
  /**
   * The value clamped to the range.
   */
  clampedValue: Accessor<number>
  /**
   * Options to format the value.
   */
  format: Accessor<Intl.NumberFormatOptions | undefined>
  /**
   * The formatted value string synced with the clamped value and range.
   */
  formattedValue: Accessor<string>
  /**
   * The `id` of the associated `<Meter.Label>` element.
   */
  labelId: Accessor<string | undefined>
  /**
   * The locale used by `Intl.NumberFormat` when formatting the value.
   */
  locale: Accessor<Intl.LocalesArgument | undefined>
  /**
   * The value normalized to a `0`–`100` percentage of the range, clamped to those bounds.
   */
  percentageValue: Accessor<number>
  /**
   * Updates the `id` of the associated `<Meter.Label>` element.
   */
  setLabelId: Setter<string | undefined>
  /**
   * The current raw value.
   */
  value: Accessor<number>
}

export const [MeterRootProvider, useMeterRootContext, useOptionalMeterRootContext] =
  createContextProvider<MeterRootContextValue>('MeterRoot')
