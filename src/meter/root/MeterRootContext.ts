import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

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
