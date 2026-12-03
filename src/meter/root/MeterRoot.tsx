import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { MeterRootProvider, clamp, formatRangeValue, valueToPercent } from './MeterRootContext'
import type { MeterRootContextValue } from './MeterRootContext'

const VISUALLY_HIDDEN_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: '-1px',
  left: 0,
  width: '1px',
  height: '1px',
  margin: 0,
  padding: 0,
  border: 0,
  overflow: 'hidden',
  'clip-path': 'inset(50%)',
  'white-space': 'nowrap',
}

export interface MeterRootState extends Record<string, unknown> {}

export interface MeterRootProps extends BaseUIComponentProps<'div', MeterRootState> {
  /**
   * A string value that provides a user-friendly name for `aria-valuenow`, the current value of the meter.
   */
  'aria-valuetext'?: JSX.AriaAttributes['aria-valuetext'] | undefined
  /**
   * Options to format the value.
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * A function that returns a string value that provides a human-readable text alternative for `aria-valuenow`, the current value of the meter.
   */
  getAriaValueText?: ((formattedValue: string, value: number) => string) | undefined
  /**
   * The locale used by `Intl.NumberFormat` when formatting the value.
   * Defaults to the user's runtime locale.
   * When server rendering, `en-US` is used until hydration.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * The maximum value
   * @default 100
   */
  max?: number | undefined
  /**
   * The minimum value
   * @default 0
   */
  min?: number | undefined
  /**
   * The current value.
   */
  value: number
}

/**
 * Groups all parts of the meter and provides the value for screen readers.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
 */
export function MeterRoot(props: MeterRootProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const min = () => props.min ?? 0
  const max = () => props.max ?? 100
  const value = () => props.value
  const format = () => props.format
  const locale = () => props.locale
  const formatLocale = () => props.locale ?? (isServer ? 'en-US' : undefined)

  const percentageValue = createMemo(() => {
    const rawPercentage = valueToPercent(value(), min(), max())
    return clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100)
  })

  const clampedValue = createMemo(() => {
    const currentMin = min()
    const currentValue = value()
    return clamp(Number.isNaN(currentValue) ? currentMin : currentValue, currentMin, max())
  })

  const formattedValue = createMemo(() =>
    formatRangeValue(clampedValue(), percentageValue(), formatLocale(), format()),
  )

  const ariaValuetext = createMemo(() => {
    const formatted = formattedValue()
    return props.getAriaValueText ? props.getAriaValueText(formatted, value()) : formatted
  })

  const contextValue: MeterRootContextValue = {
    clampedValue,
    format,
    formattedValue,
    labelId,
    locale,
    percentageValue,
    setLabelId,
    value,
  }

  const rest = omit(
    props,
    'format',
    'getAriaValueText',
    'locale',
    'max',
    'min',
    'value',
    'render',
    'class',
    'style',
    'children',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MeterRootState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <MeterRootProvider value={contextValue}>
      <Render
        role="meter"
        aria-labelledby={labelId()}
        aria-valuemax={max()}
        aria-valuemin={min()}
        aria-valuenow={clampedValue()}
        aria-valuetext={ariaValuetext()}
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      >
        {props.children}
        <span role="presentation" style={VISUALLY_HIDDEN_STYLE}>
          {/* force NVDA to read the label https://github.com/mui/base-ui/issues/4184 */}x
        </span>
      </Render>
    </MeterRootProvider>
  )
}

export namespace MeterRoot {
  export type State = MeterRootState
  export type Props = MeterRootProps
}
