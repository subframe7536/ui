import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useFieldsetRootContext } from '../../fieldset/root/FieldsetRootContext'
import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import type {
  BaseUIChangeEventDetails,
  BaseUIGenericEventDetails,
} from '../../internals/event-details'
import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import { createFormResetListener } from '../../internals/form-reset'
import { useLabelableContext } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  Orientation,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { asc } from '../utils/asc'
import { getSliderValue } from '../utils/getSliderValue'
import { SLIDER_REASONS, areArraysEqual, clamp } from '../utils/helpers'
import type { ThumbCollisionBehavior } from '../utils/resolveThumbCollision'
import { validateMinimumDistance } from '../utils/validateMinimumDistance'

import { SliderRootContextProvider } from './SliderRootContext'
import type { RegisteredThumb, SliderRootContextValue } from './SliderRootContext'

function areValuesEqual(
  newValue: number | ReadonlyArray<number>,
  oldValue: number | ReadonlyArray<number>,
): boolean {
  return (
    newValue === oldValue ||
    (Array.isArray(newValue) && Array.isArray(oldValue) && areArraysEqual(newValue, oldValue))
  )
}

function getActiveElement(doc: Document): Element | null {
  let active = doc.activeElement
  while (active && 'shadowRoot' in active && active.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement
  }
  return active
}

export interface SliderRootState extends FieldRootState, Record<string, unknown> {
  /**
   * The index of the active thumb.
   */
  activeThumbIndex: number
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the thumb is currently being dragged.
   */
  dragging: boolean
  /**
   * The maximum value.
   */
  max: number
  /**
   * The minimum value.
   */
  min: number
  /**
   * The minimum steps between values in a range slider.
   * @default 0
   */
  minStepsBetweenValues: number
  /**
   * The component orientation.
   */
  orientation: Orientation
  /**
   * The step increment of the slider when incrementing or decrementing. It will snap
   * to multiples of this value. Decimal values are supported.
   * @default 1
   */
  step: number
  /**
   * The raw number value of the slider.
   */
  values: ReadonlyArray<number>
}

export interface SliderRootChangeEventCustomProperties {
  /**
   * The index of the active thumb at the time of the change.
   */
  activeThumbIndex: number
}

export type SliderRootChangeEventReason =
  | typeof SLIDER_REASONS.inputChange
  | typeof SLIDER_REASONS.trackPress
  | typeof SLIDER_REASONS.drag
  | typeof SLIDER_REASONS.keyboard
  | typeof SLIDER_REASONS.none

export type SliderRootChangeEventDetails = BaseUIChangeEventDetails<
  SliderRootChangeEventReason,
  SliderRootChangeEventCustomProperties
>

export type SliderRootCommitEventReason =
  | typeof SLIDER_REASONS.inputChange
  | typeof SLIDER_REASONS.trackPress
  | typeof SLIDER_REASONS.drag
  | typeof SLIDER_REASONS.keyboard
  | typeof SLIDER_REASONS.none

export type SliderRootCommitEventDetails = BaseUIGenericEventDetails<SliderRootCommitEventReason>

export interface SliderRootProps<
  Value extends number | ReadonlyArray<number> = number | ReadonlyArray<number>,
> extends BaseUIComponentProps<'div', SliderRootState> {
  /**
   * The uncontrolled value of the slider when it's initially rendered.
   *
   * To render a controlled slider, use the `value` prop instead.
   */
  defaultValue?: Value | undefined
  /**
   * Whether the slider should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Options to format the value.
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * The locale used by `Intl.NumberFormat` when formatting the value.
   * Defaults to the user's runtime locale.
   * When server rendering, `en-US` is used until hydration.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * The maximum allowed value of the slider.
   * Should not be equal to min.
   * @default 100
   */
  max?: number | undefined
  /**
   * The minimum allowed value of the slider.
   * Should not be equal to max.
   * @default 0
   */
  min?: number | undefined
  /**
   * The minimum steps between values in a range slider.
   * @default 0
   */
  minStepsBetweenValues?: number | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the slider inputs.
   * Useful when the slider is rendered outside the form.
   */
  form?: string | undefined
  /**
   * The component orientation.
   * @default 'horizontal'
   */
  orientation?: Orientation | undefined
  /**
   * The granularity with which the slider can step through values. (A "discrete" slider.)
   * The `min` prop serves as the origin for the valid values.
   * We recommend (max - min) to be evenly divisible by the step.
   * @default 1
   */
  step?: number | undefined
  /**
   * The granularity with which the slider can step through values when using Page Up/Page Down or Shift + Arrow Up/Arrow Down.
   * @default 10
   */
  largeStep?: number | undefined
  /**
   * How the thumb(s) are aligned relative to `Slider.Control` when the value is at `min` or `max`:
   * - `center`: The center of the thumb is aligned with the control edge
   * - `edge`: The thumb is inset within the control such that its edge is aligned with the control edge
   * - `edge-client-only`: Same as `edge` but renders after hydration on the client
   * @default 'center'
   */
  thumbAlignment?: 'center' | 'edge' | 'edge-client-only' | undefined
  /**
   * Controls how thumbs behave when they collide during pointer interactions.
   *
   * - `'push'` (default): Thumbs push each other without restoring their previous positions when dragged back.
   * - `'swap'`: Thumbs swap places when dragged past each other.
   * - `'none'`: Thumbs cannot move past each other; excess movement is ignored.
   *
   * @default 'push'
   */
  thumbCollisionBehavior?: ThumbCollisionBehavior | undefined
  /**
   * The value of the slider.
   * For range sliders, provide an array with one value per thumb.
   */
  value?: Value | undefined
  /**
   * Callback function that is fired when the slider's value changed.
   */
  onValueChange?:
    | ((
        value: Value extends number ? number : Value,
        eventDetails: SliderRoot.ChangeEventDetails,
      ) => void)
    | undefined
  /**
   * Callback function that is fired when a value change is committed.
   * Does not fire if the value did not change, or if the change was canceled.
   * **Warning**: This is a generic event, not a change event.
   */
  onValueCommitted?:
    | ((
        value: Value extends number ? number : Value,
        eventDetails: SliderRoot.CommitEventDetails,
      ) => void)
    | undefined
}

/**
 * Groups all parts of the slider.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderRoot<
  Value extends number | ReadonlyArray<number> = number | ReadonlyArray<number>,
>(props: SliderRootProps<Value>): JSX.Element {
  const field = useFieldRootContext(true)
  const formContext = useFormContext()
  const labelable = useLabelableContext()

  const id = createId(() => props.id, 'slider')
  const rootLabelId = createMemo(() => `${id()}-label`)

  const min = (): number => props.min ?? 0
  const max = (): number => props.max ?? 100
  const step = (): number => props.step ?? 1
  const largeStep = (): number => props.largeStep ?? 10
  const minStepsBetweenValues = (): number => props.minStepsBetweenValues ?? 0
  const orientation = (): Orientation => props.orientation ?? 'horizontal'
  const thumbCollisionBehavior = (): ThumbCollisionBehavior =>
    props.thumbCollisionBehavior ?? 'push'
  const thumbAlignment = () => props.thumbAlignment ?? 'center'
  const inset = (): boolean => thumbAlignment() !== 'center'
  const fieldset = useFieldsetRootContext(true)
  const disabled = (): boolean =>
    Boolean(fieldset?.disabled() || field.disabled() || props.disabled)
  const nameProp = (): string | undefined => props.name
  const name = (): string | undefined => field.name() ?? props.name
  const form = (): string | undefined => props.form
  const format = (): Intl.NumberFormatOptions | undefined => props.format
  const locale = (): Intl.LocalesArgument | undefined => props.locale

  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const ariaLabelledby = createMemo<string | undefined>(
    () =>
      (typeof props['aria-labelledby'] === 'string' ? props['aria-labelledby'] : undefined) ??
      labelId() ??
      labelable.labelId(),
  )

  const [uncontrolledValue, setUncontrolledValue] = createSignal<number | ReadonlyArray<number>>(
    untrack(() => props.defaultValue ?? min()),
  )
  const isControlled = (): boolean => props.value !== undefined
  const valueUnwrapped = createMemo<number | ReadonlyArray<number>>(() =>
    isControlled() ? (props.value as number | ReadonlyArray<number>) : uncontrolledValue(),
  )

  const [sliderEl, setSliderEl] = createSignal<HTMLDivElement | null>(null)
  const sliderRef: { current: HTMLDivElement | null } = { current: null }
  const controlRef: { current: HTMLElement | null } = { current: null }
  const thumbRefs: { current: Array<HTMLElement | null> } = { current: [] }
  const pressedThumbCenterOffsetRef: { current: number | null } = { current: null }
  const pressedThumbIndexRef = { current: -1 }
  const pressedValuesRef: { current: ReadonlyArray<number> | null } = { current: null }
  const lastChangeReasonRef: { current: SliderRoot.ChangeEventReason } = {
    current: SLIDER_REASONS.none,
  }

  const [active, setActiveState] = createSignal(-1)
  const [lastUsedThumbIndex, setLastUsedThumbIndex] = createSignal(-1)
  const [dragging, setDragging] = createSignal(false)
  const [indicatorPosition, setIndicatorPosition] = createSignal<Array<number | undefined>>([
    undefined,
    undefined,
  ])
  const [thumbEntries, setThumbEntries] = createSignal<Array<RegisteredThumb>>([])

  const setActive = (index: number): void => {
    setActiveState(index)
    if (index !== -1) {
      setLastUsedThumbIndex(index)
    }
  }

  const registerFieldControlRef = (element: HTMLElement | null): void => {
    if (element) {
      controlRef.current = element
    }
  }

  const registerThumb = (entry: RegisteredThumb): void => {
    setThumbEntries((prev) => {
      const idx = prev.findIndex((item) => item.id === entry.id)
      const next = idx === -1 ? [...prev, entry] : prev.map((item, i) => (i === idx ? entry : item))
      // Keep DOM order when elements are attached.
      next.sort((a, b) => {
        if (!a.element || !b.element || a.element === b.element) {
          return 0
        }
        const pos = a.element.compareDocumentPosition(b.element)
        return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
      })
      thumbRefs.current = next.map((item) => item.element)
      return next
    })
  }

  const unregisterThumb = (entryId: symbol): void => {
    setThumbEntries((prev) => {
      const next = prev.filter((item) => item.id !== entryId)
      thumbRefs.current = next.map((item) => item.element)
      return next
    })
  }

  const range = (): boolean => Array.isArray(valueUnwrapped())

  const values = createMemo<ReadonlyArray<number>>(() => {
    const raw = valueUnwrapped()
    const currentMin = min()
    const currentMax = max()
    if (!Array.isArray(raw)) {
      return [clamp(raw as number, currentMin, currentMax)]
    }
    return raw.map((val) => clamp(val, currentMin, currentMax)).sort(asc)
  })

  const fieldValue = createMemo<number | ReadonlyArray<number>>(() =>
    range() ? values() : values()[0]!,
  )

  const controlSource = Symbol('slider-control')
  createEffect(
    () => ({
      enabled: !disabled(),
      id: id(),
      name: nameProp(),
      value: fieldValue(),
    }),
    ({ enabled, id: currentId, name: currentPropName, value: currentValue }) => {
      if (!enabled) {
        field.registerFieldControl(controlSource, undefined)
        return
      }
      field.registerFieldControl(controlSource, {
        controlRef: field.validation.inputRef,
        id: currentId,
        name: currentPropName,
        value: currentValue,
      })
    },
  )

  onCleanup(() => {
    field.registerFieldControl(controlSource, undefined)
  })

  let previousFieldValue = untrack(fieldValue)
  createEffect(
    () => fieldValue(),
    (nextValue) => {
      if (areValuesEqual(nextValue, previousFieldValue)) {
        return
      }
      previousFieldValue = nextValue
      formContext.clearErrors(untrack(name))
      field.validation.change(nextValue)

      const initialValue = untrack(field.validityData).initialValue as
        | number
        | ReadonlyArray<number>
        | undefined
      const isDirty =
        Array.isArray(nextValue) && Array.isArray(initialValue)
          ? !areArraysEqual(nextValue, initialValue)
          : nextValue !== initialValue
      field.setDirty(isDirty)
    },
  )

  // Native <form> reset support for uncontrolled sliders.
  createFormResetListener(sliderEl, (event) => {
    if (untrack(isControlled)) {
      return
    }
    const resetVal = untrack(() => props.defaultValue ?? min())
    const normalizedReset = Array.isArray(resetVal) ? resetVal.slice() : resetVal
    const details = createChangeEventDetails(SLIDER_REASONS.none, event, undefined, {
      activeThumbIndex: 0,
    })
    ;(
      props.onValueChange as
        | ((val: number | ReadonlyArray<number>, d: SliderRoot.ChangeEventDetails) => void)
        | undefined
    )?.(normalizedReset, details)

    if (details.isCanceled) {
      event.preventDefault()
      return
    }

    setUncontrolledValue(() => normalizedReset)
    formContext.clearErrors(untrack(name))
  })

  const onValueCommitted = (
    newValue: number | ReadonlyArray<number>,
    details: SliderRoot.CommitEventDetails,
  ): void => {
    ;(
      props.onValueCommitted as
        | ((val: number | ReadonlyArray<number>, d: SliderRoot.CommitEventDetails) => void)
        | undefined
    )?.(newValue, details)
  }

  const setValue = (
    newValue: number | Array<number>,
    details: SliderRoot.ChangeEventDetails,
  ): boolean => {
    if (
      (typeof newValue === 'number' && Number.isNaN(newValue)) ||
      areValuesEqual(newValue, untrack(valueUnwrapped))
    ) {
      return false
    }

    const nativeEvent = details.event
    const EventConstructor = (nativeEvent?.constructor ?? Event) as typeof Event
    let clonedEvent: Event
    try {
      clonedEvent = new EventConstructor(nativeEvent.type, nativeEvent as EventInit)
    } catch {
      clonedEvent = new Event(nativeEvent?.type ?? 'change')
    }

    Object.defineProperty(clonedEvent, 'target', {
      writable: true,
      value: { value: newValue, name: untrack(name) },
    })

    details.event = clonedEvent as never
    ;(
      props.onValueChange as
        | ((val: number | Array<number>, d: SliderRoot.ChangeEventDetails) => void)
        | undefined
    )?.(newValue, details)

    if (details.isCanceled) {
      return false
    }

    lastChangeReasonRef.current = details.reason
    if (!untrack(isControlled)) {
      setUncontrolledValue(newValue)
    }

    return true
  }

  const handleInputChange = (
    valueInput: number,
    index: number,
    event: KeyboardEvent | Event,
  ): void => {
    const newValue = getSliderValue(
      valueInput,
      index,
      untrack(min),
      untrack(max),
      untrack(range),
      untrack(values),
    )

    if (validateMinimumDistance(newValue, untrack(step), untrack(minStepsBetweenValues))) {
      const reason = 'key' in event ? SLIDER_REASONS.keyboard : SLIDER_REASONS.inputChange
      const applied = setValue(
        newValue,
        createChangeEventDetails(reason, event as never, undefined, {
          activeThumbIndex: index,
        }),
      )
      field.setTouched(true)

      if (applied) {
        onValueCommitted(newValue, createGenericEventDetails(reason, event as never))
      }
    }
  }

  // Blur active descendant thumb when slider becomes disabled.
  createEffect(
    () => disabled(),
    (isDisabled) => {
      if (!isDisabled) {
        return
      }
      const el = sliderRef.current
      if (el) {
        const activeEl = getActiveElement(el.ownerDocument ?? document)
        if (activeEl && el.contains(activeEl) && activeEl instanceof HTMLElement) {
          activeEl.blur()
        }
      }
      if (untrack(active) !== -1) {
        setActive(-1)
      }
    },
  )

  const state = (): SliderRootState => ({
    ...field.state(),
    activeThumbIndex: active(),
    disabled: disabled(),
    dragging: dragging(),
    orientation: orientation(),
    max: max(),
    min: min(),
    minStepsBetweenValues: minStepsBetweenValues(),
    step: step(),
    values: values(),
  })

  const contextValue: SliderRootContextValue = {
    active,
    controlRef,
    disabled,
    dragging,
    validation: field.validation,
    format,
    handleInputChange,
    indicatorPosition,
    inset,
    isArrayValue: range,
    labelId: ariaLabelledby,
    rootLabelId,
    largeStep,
    lastUsedThumbIndex,
    lastChangeReasonRef,
    form,
    locale,
    max,
    min,
    minStepsBetweenValues,
    name,
    onValueCommitted,
    orientation,
    pressedThumbCenterOffsetRef,
    pressedThumbIndexRef,
    pressedValuesRef,
    registerFieldControlRef,
    setActive,
    setDragging,
    setIndicatorPosition,
    setLabelId,
    setValue,
    state,
    step,
    thumbCollisionBehavior,
    thumbEntries,
    registerThumb,
    unregisterThumb,
    thumbRefs,
    values,
  }

  const assignRef = (el: HTMLDivElement): void => {
    sliderRef.current = el
    setSliderEl(el)
  }

  const rest = omit(
    props,
    'aria-labelledby',
    'defaultValue',
    'disabled',
    'id',
    'format',
    'largeStep',
    'locale',
    'max',
    'min',
    'minStepsBetweenValues',
    'form',
    'name',
    'onValueChange',
    'onValueCommitted',
    'orientation',
    'step',
    'thumbCollisionBehavior',
    'thumbAlignment',
    'value',
    'render',
    'class',
    'style',
    'ref',
    'children',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderRootState) => JSX.Element)(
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
    <SliderRootContextProvider value={contextValue}>
      <Render
        id={id()}
        role="group"
        aria-labelledby={ariaLabelledby()}
        data-dragging={dragging() ? '' : undefined}
        data-orientation={orientation()}
        data-disabled={disabled() ? '' : undefined}
        data-valid={state().valid === true ? '' : undefined}
        data-invalid={state().valid === false ? '' : undefined}
        data-touched={state().touched ? '' : undefined}
        data-dirty={state().dirty ? '' : undefined}
        data-focused={state().focused ? '' : undefined}
        {...rest}
        ref={[props.ref, assignRef]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {props.children}
      </Render>
    </SliderRootContextProvider>
  )
}

export namespace SliderRoot {
  export type State = SliderRootState
  export type Props<Value extends number | ReadonlyArray<number> = number | ReadonlyArray<number>> =
    SliderRootProps<Value>
  export type ChangeEventReason = SliderRootChangeEventReason
  export type ChangeEventDetails = SliderRootChangeEventDetails
  export type CommitEventReason = SliderRootCommitEventReason
  export type CommitEventDetails = SliderRootCommitEventDetails
}
