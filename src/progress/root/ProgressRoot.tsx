import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { ProgressRootProvider, formatRangeValue } from './ProgressRootContext'
import type { ProgressRootContextValue } from './ProgressRootContext'

const VISUALLY_HIDDEN_STYLE: JSX.CSSProperties = {
  'clip-path': 'inset(50%)',
  overflow: 'hidden',
  'white-space': 'nowrap',
  border: 0,
  padding: 0,
  width: '1px',
  height: '1px',
  position: 'fixed',
  margin: 0,
  top: '-1px',
  left: 0,
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(val, max))
}

function valueToPercent(value: number, min: number, max: number): number {
  return ((value - min) * 100) / (max - min)
}

export type ProgressStatus = 'indeterminate' | 'progressing' | 'complete'

export interface ProgressRootState extends Record<string, unknown> {
  /**
   * The current status.
   */
  status: ProgressStatus
}

export interface ProgressRootProps extends BaseUIComponentProps<'div', ProgressRootState> {
  /**
   * A string value that provides a user-friendly name for `aria-valuenow`, the current value of the progress bar.
   */
  'aria-valuetext'?: JSX.AriaAttributes['aria-valuetext'] | undefined
  /**
   * Options to format the value.
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * Accepts a function which returns a string value that provides a human-readable text alternative for the current value of the progress bar.
   */
  getAriaValueText?: ((formattedValue: string, value: number | null) => string) | undefined
  /**
   * The locale used by `Intl.NumberFormat` when formatting the value.
   * Defaults to the user's runtime locale.
   * When server rendering, `en-US` is used until hydration.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * The maximum value.
   * @default 100
   */
  max?: number | undefined
  /**
   * The minimum value.
   * @default 0
   */
  min?: number | undefined
  /**
   * The current value. The component is indeterminate when value is `null`.
   */
  value: number | null
}

/**
 * Groups all parts of the progress bar and provides the task completion status to screen readers.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressRoot(props: ProgressRootProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const min = () => props.min ?? 0
  const max = () => props.max ?? 100

  const metrics = createMemo(() => {
    const value = props.value
    const minVal = min()
    const maxVal = max()
    const formatLocale = props.locale ?? (isServer ? 'en-US' : undefined)

    if (value !== undefined && value !== null && Number.isFinite(value)) {
      const rawPercentage = valueToPercent(value, minVal, maxVal)
      const percentageValue = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100)
      const clampedValue = clamp(value, minVal, maxVal)
      const status: ProgressStatus = clampedValue === maxVal ? 'complete' : 'progressing'
      const formattedValue = formatRangeValue(
        clampedValue,
        percentageValue,
        formatLocale,
        props.format,
      )
      return {
        status,
        percentageValue,
        clampedValue,
        formattedValue,
        defaultAriaValueText: formattedValue,
      }
    }

    return {
      status: 'indeterminate' as ProgressStatus,
      percentageValue: null,
      clampedValue: null,
      formattedValue: '',
      defaultAriaValueText: 'indeterminate progress',
    }
  })

  const status = createMemo<ProgressStatus>(() => metrics().status)
  const state = (): ProgressRootState => ({ status: status() })

  const ariaValueText = (): string => {
    const current = metrics()
    return props.getAriaValueText
      ? props.getAriaValueText(current.formattedValue, props.value)
      : current.defaultAriaValueText
  }

  const contextValue: ProgressRootContextValue = {
    clampedValue: () => metrics().clampedValue,
    format: () => props.format,
    locale: () => props.locale,
    percentageValue: () => metrics().percentageValue,
    value: () => props.value,
    formattedValue: () => metrics().formattedValue,
    status,
    labelId,
    setLabelId,
    state,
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
        (props.render as (p: Record<string, unknown>, s: ProgressRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
    <ProgressRootProvider value={contextValue}>
      <Render
        role="progressbar"
        aria-labelledby={labelId()}
        aria-valuemax={max()}
        aria-valuemin={min()}
        aria-valuenow={metrics().clampedValue ?? undefined}
        aria-valuetext={ariaValueText()}
        data-complete={status() === 'complete' ? '' : undefined}
        data-indeterminate={status() === 'indeterminate' ? '' : undefined}
        data-progressing={status() === 'progressing' ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {props.children}
        <span role="presentation" style={VISUALLY_HIDDEN_STYLE}>
          {/* force NVDA to read the label https://github.com/mui/base-ui/issues/4184 */}x
        </span>
      </Render>
    </ProgressRootProvider>
  )
}

export namespace ProgressRoot {
  export type State = ProgressRootState
  export type Props = ProgressRootProps
}
