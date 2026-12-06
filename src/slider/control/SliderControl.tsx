import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { SliderRootState } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'
import { getMidpoint } from '../utils/getMidpoint'
import { SLIDER_REASONS, clamp } from '../utils/helpers'
import { resolveThumbCollision } from '../utils/resolveThumbCollision'
import { roundValueToStep } from '../utils/roundValueToStep'
import { validateMinimumDistance } from '../utils/validateMinimumDistance'

const INTENTIONAL_DRAG_COUNT_THRESHOLD = 2

interface Coords {
  x: number
  y: number
}

interface FingerState {
  value: number | Array<number>
  thumbIndex: number
  didSwap: boolean
}

function isTouchLikePointerType(pointerType: string | undefined): boolean {
  return pointerType === 'touch' || pointerType === 'pen'
}

function getEventTarget(event: Event): EventTarget | null {
  if (typeof event.composedPath === 'function') {
    const path = event.composedPath()
    if (path.length > 0) {
      return path[0] ?? null
    }
  }
  return event.target
}

function parseSize(value: string | null | undefined): number {
  const parsed = value !== undefined && value !== null ? Number.parseFloat(value) : 0
  return Number.isNaN(parsed) ? 0 : parsed
}

function getControlOffset(styles: CSSStyleDeclaration | null, vertical: boolean) {
  if (!styles) {
    return { start: 0, end: 0 }
  }

  const start = !vertical ? 'InlineStart' : 'Top'
  const end = !vertical ? 'InlineEnd' : 'Bottom'

  return {
    start: parseSize(styles[`border${start}Width`]) + parseSize(styles[`padding${start}`]),
    end: parseSize(styles[`border${end}Width`]) + parseSize(styles[`padding${end}`]),
  }
}

function getFingerCoords(
  event: TouchEvent | PointerEvent,
  touchIdRef: { current: number | null },
): Coords | null {
  if (
    touchIdRef.current !== undefined &&
    touchIdRef.current !== null &&
    'changedTouches' in event &&
    event.changedTouches
  ) {
    for (let i = 0; i < event.changedTouches.length; i += 1) {
      const touch = event.changedTouches[i]
      if (touch && touch.identifier === touchIdRef.current) {
        return { x: touch.clientX, y: touch.clientY }
      }
    }
    return null
  }

  const pointerEvent = event as PointerEvent
  return { x: pointerEvent.clientX, y: pointerEvent.clientY }
}

export interface SliderControlState extends SliderRootState {}

export interface SliderControlProps extends BaseUIComponentProps<'div', SliderControlState> {}

function getThumbInput(el: Element | null | undefined): HTMLInputElement | null {
  return el?.querySelector<HTMLInputElement>('input[type="range"]') ?? null
}

/**
 * The clickable, interactive part of the slider.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderControl(props: SliderControlProps): JSX.Element {
  const root = useSliderRootContext()
  const direction = useDirection()

  const [controlElement, setControlElement] = createSignal<HTMLDivElement | null>(null)
  const controlRef: { current: HTMLDivElement | null } = { current: null }
  const stylesRef: { current: CSSStyleDeclaration | null } = { current: null }
  const touchIdRef: { current: number | null } = { current: null }
  const moveCountRef = { current: 0 }
  const insetThumbOffsetRef = { current: 0 }
  const currentInteractionValueRef: { current: number | Array<number> | null } = { current: null }
  const pointerGestureRef = { current: false }
  const latestValuesRef: { current: ReadonlyArray<number> } = { current: untrack(root.values) }
  let focusFrameId: number | undefined

  createEffect(
    () => root.values(),
    (vals) => {
      latestValuesRef.current = vals
    },
  )

  function updatePressedThumb(nextIndex: number): void {
    root.pressedThumbIndexRef.current = nextIndex
    if (!root.thumbRefs.current[nextIndex]) {
      root.pressedThumbCenterOffsetRef.current = null
    }
  }

  function resetPressedThumb(): void {
    root.pressedThumbIndexRef.current = -1
    root.pressedThumbCenterOffsetRef.current = null
  }

  function isTargetDisabledThumb(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) {
      return false
    }
    return root.thumbRefs.current.some((thumbEl) => {
      if (!(thumbEl instanceof Element) || !thumbEl.contains(target)) {
        return false
      }
      return getThumbInput(thumbEl)?.disabled === true
    })
  }

  function getFingerState(fingerCoords: Coords): FingerState | null {
    const control = controlRef.current
    const thumbIndex = root.pressedThumbIndexRef.current
    const currentValues = untrack(root.values)

    if (!control || thumbIndex < 0 || thumbIndex >= currentValues.length) {
      if (thumbIndex >= currentValues.length) {
        currentInteractionValueRef.current = null
      }
      return null
    }

    const vertical = untrack(root.orientation) === 'vertical'
    const dir = untrack(direction)
    const currentMin = untrack(root.min)
    const currentMax = untrack(root.max)
    const currentStep = untrack(root.step)
    const isRange = currentValues.length > 1

    const { width, height, bottom, left, right } = control.getBoundingClientRect()
    const controlOffset = getControlOffset(stylesRef.current, vertical)
    const insetThumbOffset = insetThumbOffsetRef.current
    const controlSize =
      (vertical ? height : width) - controlOffset.start - controlOffset.end - insetThumbOffset * 2

    if (controlSize <= 0) {
      return null
    }

    const thumbCenterOffset = root.pressedThumbCenterOffsetRef.current ?? 0
    const fingerX = fingerCoords.x - thumbCenterOffset
    const fingerY = fingerCoords.y - thumbCenterOffset

    const valueSize = vertical
      ? bottom - fingerY - controlOffset.end
      : (dir === 'rtl' ? right - fingerX : fingerX - left) - controlOffset.start

    const valueRescaled = clamp((valueSize - insetThumbOffset) / controlSize, 0, 1)

    let newValue = (currentMax - currentMin) * valueRescaled + currentMin
    newValue = roundValueToStep(newValue, currentStep, currentMin)
    newValue = clamp(newValue, currentMin, currentMax)

    if (!isRange) {
      return {
        value: untrack(root.isArrayValue) ? [newValue] : newValue,
        thumbIndex,
        didSwap: false,
      }
    }

    return resolveThumbCollision(
      untrack(root.thumbCollisionBehavior),
      currentValues,
      latestValuesRef.current,
      root.pressedValuesRef.current,
      thumbIndex,
      newValue,
      currentMin,
      currentMax,
      currentStep,
      untrack(root.minStepsBetweenValues),
    )
  }

  function startPressing(fingerCoords: Coords): void {
    const currentValues = untrack(root.values)
    const isRange = currentValues.length > 1
    const vertical = untrack(root.orientation) === 'vertical'
    const currentMax = untrack(root.max)

    root.pressedValuesRef.current = isRange ? currentValues.slice() : null
    currentInteractionValueRef.current = null
    latestValuesRef.current = currentValues

    const pressedThumbIndex = root.pressedThumbIndexRef.current
    let closestThumbIndex = pressedThumbIndex

    if (pressedThumbIndex > -1 && pressedThumbIndex < currentValues.length) {
      if (currentValues[pressedThumbIndex] === currentMax) {
        let candidateIndex = pressedThumbIndex
        while (candidateIndex > 0 && currentValues[candidateIndex - 1] === currentMax) {
          candidateIndex -= 1
        }
        closestThumbIndex = candidateIndex
      }
    } else {
      const axis = !vertical ? 'x' : 'y'
      let minDistance: number | undefined
      closestThumbIndex = -1

      for (let i = 0; i < root.thumbRefs.current.length; i += 1) {
        const thumbEl = root.thumbRefs.current[i]
        if (thumbEl instanceof HTMLElement && !getThumbInput(thumbEl)?.disabled) {
          const midpoint = getMidpoint(thumbEl, vertical)
          const distance = Math.abs(fingerCoords[axis] - midpoint)
          if (minDistance === undefined || distance <= minDistance) {
            closestThumbIndex = i
            minDistance = distance
          }
        }
      }
    }

    if (closestThumbIndex > -1 && closestThumbIndex !== pressedThumbIndex) {
      updatePressedThumb(closestThumbIndex)
    }

    if (untrack(root.inset)) {
      const thumbEl = root.thumbRefs.current[closestThumbIndex]
      if (thumbEl instanceof HTMLElement) {
        const thumbRect = thumbEl.getBoundingClientRect()
        const side = !vertical ? 'width' : 'height'
        insetThumbOffsetRef.current = thumbRect[side] / 2
      }
    }
  }

  function focusThumb(thumbIndex: number): void {
    const input = getThumbInput(root.thumbRefs.current[thumbIndex])
    if (!input) {
      return
    }
    input.focus({ preventScroll: true })
  }

  function setValueFromPointer(
    finger: FingerState,
    reason: typeof SLIDER_REASONS.trackPress | typeof SLIDER_REASONS.drag,
    nativeEvent: TouchEvent | PointerEvent,
  ): boolean {
    const applied = root.setValue(
      finger.value,
      createChangeEventDetails(reason, nativeEvent as never, undefined, {
        activeThumbIndex: finger.thumbIndex,
      }),
    )

    if (applied) {
      currentInteractionValueRef.current = finger.value
      latestValuesRef.current = Array.isArray(finger.value) ? finger.value : [finger.value]

      if (finger.didSwap) {
        updatePressedThumb(finger.thumbIndex)
        focusThumb(finger.thumbIndex)
      }
    }

    return applied
  }

  const stopListening = (): void => {
    const doc =
      controlRef.current?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined)
    if (doc) {
      doc.removeEventListener('pointermove', handleTouchMove)
      doc.removeEventListener('pointerup', handleTouchEnd)
      doc.removeEventListener('pointercancel', handlePointerCancel)
      doc.removeEventListener('touchmove', handleTouchMove)
      doc.removeEventListener('touchend', handleTouchEnd)
      doc.removeEventListener('touchcancel', handleTouchEnd)
    }
    if (focusFrameId !== undefined && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(focusFrameId)
      focusFrameId = undefined
    }
    touchIdRef.current = null
    root.pressedValuesRef.current = null
    currentInteractionValueRef.current = null
    pointerGestureRef.current = false
  }

  const handleTouchEnd = (nativeEvent: TouchEvent | PointerEvent): void => {
    if (getFingerCoords(nativeEvent, touchIdRef) === null) {
      return
    }

    root.setActive(-1)
    root.setDragging(false)
    root.pressedThumbCenterOffsetRef.current = null

    const interactionValue = currentInteractionValueRef.current
    if (
      Array.isArray(interactionValue) &&
      interactionValue.length !== untrack(root.values).length
    ) {
      currentInteractionValueRef.current = null
    }

    if (
      currentInteractionValueRef.current !== undefined &&
      currentInteractionValueRef.current !== null
    ) {
      const commitReason = root.lastChangeReasonRef.current
      root.onValueCommitted(
        currentInteractionValueRef.current,
        createGenericEventDetails(commitReason, nativeEvent as never),
      )
    }

    if (
      'pointerType' in nativeEvent &&
      controlRef.current?.hasPointerCapture?.(nativeEvent.pointerId)
    ) {
      try {
        controlRef.current.releasePointerCapture(nativeEvent.pointerId)
      } catch {
        // Ignore release errors.
      }
    }

    root.pressedThumbIndexRef.current = -1
    stopListening()
  }

  const handleTouchMove = (nativeEvent: TouchEvent | PointerEvent): void => {
    const fingerCoords = getFingerCoords(nativeEvent, touchIdRef)
    if (fingerCoords === undefined || fingerCoords === null) {
      return
    }

    moveCountRef.current += 1

    if (nativeEvent.type === 'pointermove' && (nativeEvent as PointerEvent).buttons === 0) {
      handleTouchEnd(nativeEvent)
      return
    }

    const finger = getFingerState(fingerCoords)
    if (finger === undefined || finger === null) {
      return
    }

    if (
      validateMinimumDistance(finger.value, untrack(root.step), untrack(root.minStepsBetweenValues))
    ) {
      if (!untrack(root.dragging) && moveCountRef.current > INTENTIONAL_DRAG_COUNT_THRESHOLD) {
        root.setDragging(true)
      }
      setValueFromPointer(finger, SLIDER_REASONS.drag, nativeEvent)
    }
  }

  const handlePointerCancel = (nativeEvent: PointerEvent): void => {
    if (touchIdRef.current !== undefined && touchIdRef.current !== null) {
      return
    }
    handleTouchEnd(nativeEvent)
  }

  const handleTouchStart = (nativeEvent: TouchEvent): void => {
    const startedByPointer = pointerGestureRef.current
    pointerGestureRef.current = false

    if (untrack(root.disabled)) {
      return
    }

    if (isTargetDisabledThumb(getEventTarget(nativeEvent))) {
      resetPressedThumb()
      return
    }

    const touch = nativeEvent.changedTouches[0]
    if (touch === undefined || touch === null) {
      return
    }

    touchIdRef.current = touch.identifier

    if (!startedByPointer) {
      const fingerCoords = { x: touch.clientX, y: touch.clientY }
      startPressing(fingerCoords)

      const finger = getFingerState(fingerCoords)
      if (finger === undefined || finger === null) {
        return
      }

      focusThumb(finger.thumbIndex)
      setValueFromPointer(finger, SLIDER_REASONS.trackPress, nativeEvent)
      moveCountRef.current = 0
    }

    const doc = controlRef.current?.ownerDocument ?? document
    doc.addEventListener('touchmove', handleTouchMove, { passive: true })
    doc.addEventListener('touchend', handleTouchEnd, { passive: true })
    doc.addEventListener('touchcancel', handleTouchEnd, { passive: true })
  }

  createEffect(
    () => controlElement(),
    (el) => {
      if (!el) {
        return () => stopListening()
      }
      const unsub = attachEventListener(el, 'touchstart', handleTouchStart, { passive: true })
      return () => {
        unsub()
        if (focusFrameId !== undefined) {
          cancelAnimationFrame(focusFrameId)
          focusFrameId = undefined
        }
        stopListening()
      }
    },
  )

  createEffect(
    () => root.disabled(),
    (isDisabled) => {
      if (isDisabled) {
        stopListening()
      }
    },
  )

  onCleanup(() => {
    if (focusFrameId !== undefined) {
      cancelAnimationFrame(focusFrameId)
    }
    stopListening()
  })

  const assignRef = (el: HTMLDivElement): void => {
    controlRef.current = el
    root.registerFieldControlRef(el)
    setControlElement(el)
    if (
      (stylesRef.current === undefined || stylesRef.current === null) &&
      el.ownerDocument?.defaultView
    ) {
      stylesRef.current = el.ownerDocument.defaultView.getComputedStyle(el)
    }
  }

  const handlePointerDown = (
    event: PointerEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    pointerGestureRef.current = false
    const control = controlRef.current
    const target = getEventTarget(event)

    if (
      !control ||
      untrack(root.disabled) ||
      event.defaultPrevented ||
      !(target instanceof Element) ||
      event.button !== 0
    ) {
      return
    }

    if (isTargetDisabledThumb(target)) {
      resetPressedThumb()
      return
    }

    const fingerCoords = { x: event.clientX, y: event.clientY }
    startPressing(fingerCoords)

    const finger = getFingerState(fingerCoords)
    if (finger === undefined || finger === null) {
      return
    }

    const doc = control.ownerDocument ?? document
    const thumbEl = root.thumbRefs.current[finger.thumbIndex]
    const pressedOnFocusedThumb = Boolean(
      thumbEl && doc.activeElement && thumbEl.contains(doc.activeElement),
    )

    if (pressedOnFocusedThumb) {
      event.preventDefault()
    } else if (typeof requestAnimationFrame === 'function') {
      if (focusFrameId !== undefined && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(focusFrameId)
      }
      focusFrameId = requestAnimationFrame(() => {
        focusFrameId = undefined
        if (!untrack(root.disabled)) {
          focusThumb(finger.thumbIndex)
        }
      })
    } else {
      focusThumb(finger.thumbIndex)
    }

    root.setDragging(true)

    const pressedOnAnyThumb =
      root.pressedThumbCenterOffsetRef.current !== undefined &&
      root.pressedThumbCenterOffsetRef.current !== null
    if (!pressedOnAnyThumb) {
      setValueFromPointer(finger, SLIDER_REASONS.trackPress, event)
    }

    if (typeof event.pointerId === 'number' && typeof control.setPointerCapture === 'function') {
      try {
        control.setPointerCapture(event.pointerId)
      } catch {
        // Ignore in jsdom or synthetic pointer events.
      }
    }

    moveCountRef.current = 0
    pointerGestureRef.current = isTouchLikePointerType(event.pointerType)
    doc.addEventListener('pointermove', handleTouchMove, { passive: true })
    doc.addEventListener('pointerup', handleTouchEnd, { once: true })
    doc.addEventListener('pointercancel', handlePointerCancel, { once: true })
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'onPointerDown')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderControlState) => JSX.Element)(
          p as Record<string, unknown>,
          root.state(),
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
      data-dragging={root.state().dragging ? '' : undefined}
      data-orientation={root.state().orientation}
      data-disabled={root.state().disabled ? '' : undefined}
      data-valid={root.state().valid === true ? '' : undefined}
      data-invalid={root.state().valid === false ? '' : undefined}
      data-touched={root.state().touched ? '' : undefined}
      data-dirty={root.state().dirty ? '' : undefined}
      data-focused={root.state().focused ? '' : undefined}
      {...rest}
      ref={[props.ref, assignRef]}
      class={typeof props.class === 'function' ? props.class(root.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(root.state()) : props.style}
      onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
    />
  )
}

export namespace SliderControl {
  export type State = SliderControlState
  export type Props = SliderControlProps
}
