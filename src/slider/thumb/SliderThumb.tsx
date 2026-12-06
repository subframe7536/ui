import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import { useLabelableId } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  BaseUIEvent,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import type { SliderRootState } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'
import { getMidpoint } from '../utils/getMidpoint'
import { getSliderValue } from '../utils/getSliderValue'
import { clamp, formatSliderNumber, valueToPercent } from '../utils/helpers'
import { getDecimalPrecision, roundValueToStep } from '../utils/roundValueToStep'

const VISUALLY_HIDDEN_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: '-1px',
  left: 0,
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
  overflow: 'hidden',
  'clip-path': 'inset(50%)',
  'white-space': 'nowrap',
}

const COMPOSITE_KEYS = new Set(['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'Home', 'End'])
const ALL_KEYS = new Set([...COMPOSITE_KEYS, 'PageUp', 'PageDown'])

function getDefaultAriaValueText(
  values: ReadonlyArray<number>,
  index: number,
  format: Intl.NumberFormatOptions | undefined,
  locale: Intl.LocalesArgument | undefined,
): string | undefined {
  if (index < 0 || index >= values.length) {
    return undefined
  }
  if (values.length === 2) {
    return `${formatSliderNumber(values[index], locale, format)} ${index === 0 ? 'start' : 'end'} range`
  }
  return format ? formatSliderNumber(values[index], locale, format) : undefined
}

function getNewValue(
  thumbValue: number,
  increment: number,
  direction: number,
  min: number,
  max: number,
): number {
  const value = thumbValue + increment * direction
  const roundedValue = Number(
    value.toFixed(
      Math.max(
        getDecimalPrecision(thumbValue),
        getDecimalPrecision(increment),
        getDecimalPrecision(min),
      ),
    ),
  )
  return clamp(roundedValue, min, max)
}

export interface ThumbMetadata {
  inputId: string | undefined
}

export interface SliderThumbState extends SliderRootState {}

export interface SliderThumbProps extends Omit<
  BaseUIComponentProps<'div', SliderThumbState>,
  'onBlur' | 'onFocus' | 'onKeyDown'
> {
  /**
   * Whether the thumb should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A string value forwarded to the `aria-valuetext` attribute of the `input`.
   * Ignored when `getAriaValueText` is provided.
   */
  'aria-valuetext'?: JSX.AriaAttributes['aria-valuetext'] | undefined
  /**
   * A function which returns a string value for the `aria-label` attribute of the `input`.
   */
  getAriaLabel?: ((index: number) => string) | null | undefined
  /**
   * A function which returns a string value for the `aria-valuetext` attribute of the `input`.
   */
  getAriaValueText?:
    | ((formattedValue: string, value: number, index: number) => string)
    | null
    | undefined
  /**
   * The index of the thumb which corresponds to the index of its value in the
   * `value` or `defaultValue` array.
   */
  index?: number | undefined
  /**
   * A ref to access the nested input element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
  /**
   * A blur handler forwarded to the `input`.
   */
  onBlur?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>> | undefined
  /**
   * A focus handler forwarded to the `input`.
   */
  onFocus?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>> | undefined
  /**
   * A keydown handler forwarded to the `input`.
   */
  onKeyDown?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<KeyboardEvent>> | undefined
  /**
   * Optional tab index attribute forwarded to the `input`.
   */
  tabIndex?: number | undefined
}

/**
 * The draggable part of the slider at the tip of the indicator.
 * Renders a `<div>` element and a nested `<input type="range">`.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderThumb(props: SliderThumbProps): JSX.Element {
  const root = useSliderRootContext()
  const direction = useDirection()
  const field = useFieldRootContext(true)

  const id = createId(() => props.id, 'slider-thumb')
  const defaultInputId = createId(undefined, 'slider-input')
  const labelableId = useLabelableId()

  const disabled = (): boolean => Boolean(props.disabled || root.disabled())
  const range = (): boolean => root.values().length > 1
  const vertical = (): boolean => root.orientation() === 'vertical'
  const rtl = (): boolean => direction() === 'rtl'
  const formatLocale = () => root.locale() ?? (isServer ? 'en-US' : undefined)

  const inputId = createMemo(() => (range() ? defaultInputId() : labelableId()))

  const thumbSymbol = Symbol('slider-thumb')
  const [thumbElement, setThumbElement] = createSignal<HTMLDivElement | null>(null)
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const thumbRef: { current: HTMLDivElement | null } = { current: null }
  const inputRef: { current: HTMLInputElement | null } = { current: null }

  const setFocused = useSetFieldFocused(disabled, inputElement)

  createEffect(
    () => [thumbElement(), inputId()] as const,
    ([el, currentInputId]) => {
      root.registerThumb({ id: thumbSymbol, element: el, inputId: currentInputId })
    },
  )

  onCleanup(() => {
    if (!isServer) {
      root.unregisterThumb(thumbSymbol)
    }
    if (inputRef.current && root.validation.inputRef.current === inputRef.current) {
      root.validation.inputRef.current = null
    }
  })

  const registeredIndex = createMemo(() => {
    const idx = root.thumbEntries().findIndex((entry) => entry.id === thumbSymbol)
    return idx === -1 ? 0 : idx
  })

  const index = createMemo(() => (!range() ? 0 : (props.index ?? registeredIndex())))
  const last = createMemo(() => index() === root.values().length - 1)
  const thumbValue = createMemo(() => root.values()[index()] ?? root.min())
  const thumbValuePercent = createMemo(() => valueToPercent(thumbValue(), root.min(), root.max()))

  const [positionPercent, setPositionPercent] = createSignal<number | undefined>(undefined)

  const updateInsetPosition = (): void => {
    const control = root.controlRef.current
    const thumb = thumbRef.current
    if (!control || !thumb) {
      return
    }
    const thumbRect = thumb.getBoundingClientRect()
    const controlRect = control.getBoundingClientRect()
    const side = untrack(vertical) ? 'height' : 'width'
    if (!controlRect[side]) {
      return
    }
    const controlSize = controlRect[side] - thumbRect[side]
    const thumbOffsetFromControlEdge =
      thumbRect[side] / 2 + (controlSize * untrack(thumbValuePercent)) / 100
    const nextPositionPercent = (thumbOffsetFromControlEdge / controlRect[side]) * 100
    const nextInsetPosition = Number.isFinite(nextPositionPercent) ? nextPositionPercent : undefined

    setPositionPercent(nextInsetPosition)
    const idx = untrack(index)
    if (idx === 0) {
      root.setIndicatorPosition((prev) => [nextInsetPosition, prev[1]])
    } else if (untrack(last)) {
      root.setIndicatorPosition((prev) => [prev[0], nextInsetPosition])
    }
  }

  createEffect(
    () => [root.inset(), thumbValuePercent(), index(), last(), thumbElement()] as const,
    ([isInset]) => {
      if (isInset) {
        updateInsetPosition()
      }
    },
  )

  const thumbStyle = createMemo<JSX.CSSProperties>(() => {
    const isInset = root.inset()
    const percent = thumbValuePercent()
    if (!isInset && !Number.isFinite(percent)) {
      return VISUALLY_HIDDEN_STYLE
    }

    const isVertical = vertical()
    const isRtl = rtl()
    const startEdge = isVertical ? 'bottom' : 'inset-inline-start'
    const crossEdge = isVertical ? 'left' : 'top'
    const idx = index()
    const activeIdx = root.active()
    const lastUsed = root.lastUsedThumbIndex()
    const safeLastUsed = lastUsed >= 0 && lastUsed < root.values().length ? lastUsed : -1

    let zIndex: number | undefined
    if (range()) {
      if (activeIdx === idx) {
        zIndex = 2
      } else if (safeLastUsed === idx) {
        zIndex = 1
      }
    } else if (activeIdx === idx) {
      zIndex = 1
    }

    const base: JSX.CSSProperties & Record<string, unknown> = {
      position: 'absolute',
      [startEdge]: isInset ? 'var(--position)' : `${percent}%`,
      [crossEdge]: '50%',
      translate: `${(isVertical || !isRtl ? -1 : 1) * 50}% ${(isVertical ? 1 : -1) * 50}%`,
      'z-index': zIndex,
    }

    if (isInset) {
      base['--position'] = `${positionPercent() ?? 0}%`
      if (positionPercent() === undefined) {
        base.visibility = 'hidden'
      }
    }

    return base
  })

  const thumbState = (): SliderThumbState => ({
    ...root.state(),
    disabled: disabled(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const base = thumbStyle()
    const userStyle = typeof props.style === 'function' ? props.style(thumbState()) : props.style
    if (typeof userStyle === 'string') {
      const baseCss = Object.entries(base)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${k}:${v}`)
        .join(';')
      return `${baseCss};${userStyle}`
    }
    return {
      ...base,
      ...userStyle,
    }
  }

  const ariaLabel = (): string | undefined =>
    typeof props.getAriaLabel === 'function'
      ? props.getAriaLabel(index())
      : typeof props['aria-label'] === 'string'
        ? props['aria-label']
        : undefined

  const ariaValueText = (): string | undefined => {
    const val = thumbValue()
    const idx = index()
    if (typeof props.getAriaValueText === 'function') {
      return props.getAriaValueText(
        formatSliderNumber(val, formatLocale(), root.format()),
        val,
        idx,
      )
    }
    return (
      (typeof props['aria-valuetext'] === 'string' ? props['aria-valuetext'] : undefined) ??
      getDefaultAriaValueText(root.values(), idx, root.format(), formatLocale())
    )
  }

  const assignThumbRef = (el: HTMLDivElement): void => {
    thumbRef.current = el
    setThumbElement(el)
  }

  const assignInputRef = (el: HTMLInputElement): void => {
    inputRef.current = el
    root.validation.inputRef.current = el
    setInputElement(el)
  }

  const handleThumbPointerDown = (
    event: PointerEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    if (untrack(disabled)) {
      return
    }
    root.pressedThumbIndexRef.current = untrack(index)
    const isVertical = untrack(vertical)
    const midpoint = getMidpoint(event.currentTarget, isVertical)
    root.pressedThumbCenterOffsetRef.current =
      (isVertical ? event.clientY : event.clientX) - midpoint
  }

  const handleRangeChange = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    root.handleInputChange(event.currentTarget.valueAsNumber, untrack(index), event)
  }

  const handleInputFocus = (): void => {
    root.setActive(untrack(index))
    setFocused(true)
  }

  const handleInputBlur = (
    event: FocusEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    root.setActive(-1)

    const relatedTarget = event.relatedTarget as Node | null
    if (relatedTarget && root.thumbRefs.current.some((thumb) => thumb?.contains(relatedTarget))) {
      return
    }

    field.setTouched(true)
    setFocused(false)

    if (untrack(field.validationMode) === 'onBlur') {
      void root.validation.commit(
        getSliderValue(
          untrack(thumbValue),
          untrack(index),
          untrack(root.min),
          untrack(root.max),
          untrack(root.isArrayValue),
          untrack(root.values),
        ),
      )
    }
  }

  const handleInputKeyDown = (
    event: KeyboardEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.defaultPrevented || untrack(disabled)) {
      return
    }
    if (!ALL_KEYS.has(event.key)) {
      return
    }
    if (COMPOSITE_KEYS.has(event.key)) {
      event.stopPropagation()
    }

    const currentStep = untrack(root.step)
    const currentLargeStep = untrack(root.largeStep)
    const currentMin = untrack(root.min)
    const currentMax = untrack(root.max)
    const currentValues = untrack(root.values)
    const currentIndex = untrack(index)
    const isRange = untrack(range)
    const isRtl = untrack(rtl)
    const minSteps = untrack(root.minStepsBetweenValues)

    let newValue: number | null = null
    let dir = 0
    let increment = event.shiftKey ? currentLargeStep : currentStep
    const roundedValue = roundValueToStep(untrack(thumbValue), currentStep, currentMin)

    switch (event.key) {
      case 'ArrowUp':
        dir = 1
        break
      case 'ArrowRight':
        dir = isRtl ? -1 : 1
        break
      case 'ArrowDown':
        dir = -1
        break
      case 'ArrowLeft':
        dir = isRtl ? 1 : -1
        break
      case 'PageUp':
        increment = currentLargeStep
        dir = 1
        break
      case 'PageDown':
        increment = currentLargeStep
        dir = -1
        break
      case 'End':
        newValue =
          isRange && Number.isFinite(currentValues[currentIndex + 1])
            ? currentValues[currentIndex + 1]! - currentStep * minSteps
            : currentMax
        break
      case 'Home':
        newValue =
          isRange && Number.isFinite(currentValues[currentIndex - 1])
            ? currentValues[currentIndex - 1]! + currentStep * minSteps
            : currentMin
        break
      default:
        break
    }

    if (dir !== 0) {
      newValue = getNewValue(roundedValue, increment, dir, currentMin, currentMax)
    }

    if (newValue !== null) {
      root.handleInputChange(newValue, currentIndex, event)
      event.preventDefault()
    }
  }

  const inputStyle = (): JSX.CSSProperties => ({
    ...VISUALLY_HIDDEN_STYLE,
    width: '100%',
    height: '100%',
    'writing-mode': vertical() ? (rtl() ? 'vertical-rl' : 'vertical-lr') : undefined,
  })

  const rest = omit(
    props,
    'render',
    'children',
    'class',
    'style',
    'ref',
    'aria-describedby',
    'aria-label',
    'aria-labelledby',
    'aria-valuetext',
    'disabled',
    'getAriaLabel',
    'getAriaValueText',
    'id',
    'index',
    'inputRef',
    'onBlur',
    'onFocus',
    'onKeyDown',
    'onPointerDown',
    'tabIndex',
    'tabindex',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderThumbState) => JSX.Element)(
          p as Record<string, unknown>,
          thumbState(),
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
    <Render
      id={id()}
      data-index={index()}
      data-dragging={thumbState().dragging ? '' : undefined}
      data-orientation={thumbState().orientation}
      data-disabled={disabled() ? '' : undefined}
      data-valid={thumbState().valid === true ? '' : undefined}
      data-invalid={thumbState().valid === false ? '' : undefined}
      data-touched={thumbState().touched ? '' : undefined}
      data-dirty={thumbState().dirty ? '' : undefined}
      data-focused={thumbState().focused ? '' : undefined}
      {...rest}
      ref={[props.ref, assignThumbRef]}
      class={typeof props.class === 'function' ? props.class(thumbState()) : props.class}
      style={resolvedStyle()}
      onPointerDown={composeHandlers(props.onPointerDown, handleThumbPointerDown)}
    >
      {props.children}
      <input
        ref={[props.inputRef, assignInputRef]}
        type="range"
        id={inputId()}
        name={root.name()}
        form={root.form()}
        min={root.min()}
        max={root.max()}
        step={root.step()}
        value={thumbValue()}
        disabled={disabled()}
        tabindex={props.tabIndex ?? props.tabindex}
        aria-label={ariaLabel()}
        aria-labelledby={
          props['aria-labelledby'] ??
          (ariaLabel() === undefined || ariaLabel() === null ? root.labelId() : undefined)
        }
        aria-describedby={props['aria-describedby']}
        aria-orientation={root.orientation()}
        aria-valuenow={thumbValue()}
        aria-valuetext={ariaValueText()}
        aria-invalid={!disabled() && field.invalid() ? 'true' : undefined}
        style={inputStyle()}
        onChange={handleRangeChange}
        onFocus={(event) => composeHandlers(props.onFocus, handleInputFocus)(event)}
        onBlur={(event) => composeHandlers(props.onBlur, handleInputBlur)(event)}
        onKeyDown={(event) => composeHandlers(props.onKeyDown, handleInputKeyDown)(event)}
      />
    </Render>
  )
}

export namespace SliderThumb {
  export type State = SliderThumbState
  export type Props = SliderThumbProps
}
