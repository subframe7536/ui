import type { JSX } from '@solidjs/web'
import { createSignal } from 'solid-js'
import type { Accessor } from 'solid-js'

import { containsComposed, isElement } from '../../internals/overlay/dom'

export type SwipeDirection = 'up' | 'down' | 'left' | 'right'
export type ScrollAxis = 'horizontal' | 'vertical'

export const BASE_UI_SWIPE_IGNORE_ATTRIBUTE = 'data-base-ui-swipe-ignore'
export const BASE_UI_SWIPE_IGNORE_SELECTOR = `[${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}]`
export const DRAWER_SWIPE_REASON = 'swipe' as const

const DEFAULT_SWIPE_THRESHOLD = 40
const REVERSE_CANCEL_THRESHOLD = 10
const MIN_VELOCITY_DURATION_MS = 50
// Under one frame at 240 Hz, so it only damps near-simultaneous samples.
const MIN_RELEASE_VELOCITY_DURATION_MS = 4
const MAX_RELEASE_VELOCITY_AGE_MS = 80
const MIN_VELOCITY_SAMPLE_DISTANCE = 1
const DEFAULT_IGNORE_SELECTOR = 'button,a,input,select,textarea,label,[role="button"]'

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max)
}

export function ownerDocument(node: Node | null | undefined): Document {
  return node?.ownerDocument ?? document
}

export function ownerWindow(node: Node | null | undefined): Window {
  return ownerDocument(node).defaultView ?? window
}

export function isAndroid(): boolean {
  if (typeof navigator === 'undefined') {
    return false
  }
  return /android/i.test(navigator.userAgent)
}

export function getEventTarget(event: Event): EventTarget | null {
  if ('composedPath' in event && typeof event.composedPath === 'function') {
    const path = event.composedPath()
    if (path.length > 0) {
      return path[0] ?? event.target
    }
  }
  return event.target
}

export function closestComposed(target: Element | null, selector: string): Element | null {
  if (!target) {
    return null
  }
  const direct = target.closest(selector)
  if (direct) {
    return direct
  }
  let current: Node | null = target
  while (current) {
    if (isElement(current) && current.matches(selector)) {
      return current
    }
    if (current.parentNode) {
      current = current.parentNode
    } else {
      const root = current.getRootNode()
      current = root.nodeType === 11 && 'host' in root ? (root as ShadowRoot).host : null
    }
  }
  return null
}

export function getElementAtPoint(
  root: Node | null | undefined,
  x: number,
  y: number,
): Element | null {
  if (!root) {
    return null
  }
  if ('elementFromPoint' in root && typeof (root as Document).elementFromPoint === 'function') {
    try {
      const el = (root as Document).elementFromPoint(x, y)
      if (el) {
        return el
      }
    } catch {
      // jsdom or detached shadow root may throw
    }
  }
  return null
}

export function getElementTransform(element: HTMLElement): { x: number; y: number; scale: number } {
  const win = ownerWindow(element)
  const computedStyle = win.getComputedStyle(element)
  const transform = computedStyle.transform
  let translateX = 0
  let translateY = 0
  let scale = 1

  if (transform && transform !== 'none') {
    const matrix3dMatch = transform.match(/^matrix3d\(([^)]+)\)$/)
    if (matrix3dMatch?.[1]) {
      const values = matrix3dMatch[1].split(',').map(Number)
      if (values.length === 16) {
        scale = Math.hypot(values[0] ?? 1, values[1] ?? 0) || 1
        translateX = values[12] ?? 0
        translateY = values[13] ?? 0
      }
    } else {
      const matrixMatch = transform.match(/^matrix\(([^)]+)\)$/)
      if (matrixMatch?.[1]) {
        const values = matrixMatch[1].split(',').map(Number)
        if (values.length === 6) {
          scale = Math.hypot(values[0] ?? 1, values[1] ?? 0) || 1
          translateX = values[4] ?? 0
          translateY = values[5] ?? 0
        }
      }
    }
  }

  return {
    x: Number.isFinite(translateX) ? translateX : 0,
    y: Number.isFinite(translateY) ? translateY : 0,
    scale: Number.isFinite(scale) && scale > 0 ? scale : 1,
  }
}

function isScrollableOnAxis(element: HTMLElement, axis: ScrollAxis): boolean {
  const win = ownerWindow(element)
  const style = win.getComputedStyle(element)
  const overflow = axis === 'vertical' ? style.overflowY : style.overflowX
  if (!/(auto|scroll|overlay)/.test(overflow)) {
    return false
  }
  if (axis === 'vertical') {
    return element.scrollHeight > element.clientHeight
  }
  return element.scrollWidth > element.clientWidth
}

export function findScrollableTouchTarget(
  target: EventTarget | null,
  boundary: HTMLElement,
  axis: ScrollAxis,
): HTMLElement | null {
  let current: Node | null = target instanceof Node ? target : null
  while (current && current !== boundary) {
    if (current instanceof HTMLElement && isScrollableOnAxis(current, axis)) {
      return current
    }
    if (current.parentNode) {
      current = current.parentNode
    } else {
      const root = current.getRootNode()
      current = root.nodeType === 11 && 'host' in root ? (root as ShadowRoot).host : null
    }
  }
  if (boundary instanceof HTMLElement && isScrollableOnAxis(boundary, axis)) {
    return boundary
  }
  return null
}

export function findScrollableAncestor(
  target: EventTarget | null,
  boundary: HTMLElement,
  axis: ScrollAxis,
): HTMLElement | null {
  let current: Node | null = target instanceof Node ? target : null
  while (current && current !== boundary) {
    if (current instanceof HTMLElement && isScrollableOnAxis(current, axis)) {
      return current
    }
    if (current.parentNode) {
      current = current.parentNode
    } else {
      const root = current.getRootNode()
      current = root.nodeType === 11 && 'host' in root ? (root as ShadowRoot).host : null
    }
  }
  return null
}

export function getDisplacement(direction: SwipeDirection, deltaX: number, deltaY: number): number {
  switch (direction) {
    case 'up':
      return -deltaY
    case 'down':
      return deltaY
    case 'left':
      return -deltaX
    case 'right':
      return deltaX
    default:
      return 0
  }
}

export function applyDirectionalDamping(
  deltaX: number,
  deltaY: number,
  directions: ReadonlyArray<SwipeDirection>,
): { x: number; y: number } {
  const dampAxis = (delta: number, negative: SwipeDirection, positive: SwipeDirection) =>
    (delta < 0 && !directions.includes(negative)) || (delta > 0 && !directions.includes(positive))
      ? Math.sign(delta) * Math.abs(delta) ** 0.5
      : delta

  return {
    x: dampAxis(deltaX, 'left', 'right'),
    y: dampAxis(deltaY, 'up', 'down'),
  }
}

const clampAxis = (pos: number, base: number, move: number) =>
  (move < 0 && pos > base) || (move > 0 && pos < base) ? pos : base

export function updateSwipeCancelBaseline(
  baseline: { x: number; y: number },
  position: { x: number; y: number },
  movement: { x: number; y: number },
): { x: number; y: number } {
  return {
    x: clampAxis(position.x, baseline.x, movement.x),
    y: clampAxis(position.y, baseline.y, movement.y),
  }
}

export function shouldCancelReverseSwipe(
  directions: ReadonlyArray<SwipeDirection>,
  maxDisplacement: number,
  currentDisplacement: number,
): boolean {
  return (
    (!directions.includes('left') || !directions.includes('right')) &&
    (!directions.includes('up') || !directions.includes('down')) &&
    maxDisplacement - currentDisplacement >= REVERSE_CANCEL_THRESHOLD
  )
}

export function getDismissDirection(
  directions: ReadonlyArray<SwipeDirection>,
  deltaX: number,
  deltaY: number,
  threshold: number,
): SwipeDirection | undefined {
  return directions.find((direction) => getDisplacement(direction, deltaX, deltaY) > threshold)
}

function getValidTimeStamp(timeStamp: number): number | null {
  return Number.isFinite(timeStamp) && timeStamp > 0 ? timeStamp : null
}

function getDragTransform(dragOffset: { x: number; y: number }, scale: number): string {
  return `translate3d(${dragOffset.x}px,${dragOffset.y}px,0) scale(${scale})`
}

function hasPrimaryMouseButton(buttons: number): boolean {
  return buttons % 2 === 1
}

function safelyChangePointerCapture(
  element: HTMLElement,
  pointerId: number,
  method: 'setPointerCapture' | 'releasePointerCapture',
) {
  const pointerCaptureMethod = element[method]
  if (typeof pointerCaptureMethod !== 'function') {
    return
  }

  try {
    pointerCaptureMethod.call(element, pointerId)
  } catch {
    // Capture can throw `NotFoundError` once the pointer is gone; nothing to recover.
  }
}

export interface SwipeDismissProgressDetails {
  deltaX: number
  deltaY: number
  direction: SwipeDirection | undefined
}

export interface SwipeDismissStartDetails {
  nativeEvent: PointerEvent | TouchEvent
  direction: SwipeDirection | undefined
}

export interface CreateSwipeDismissOptions {
  enabled: () => boolean
  directions: () => ReadonlyArray<SwipeDirection>
  element: () => HTMLElement | undefined
  movementCssVars: { x: string; y: string }
  swipeThreshold?:
    | number
    | ((details: { element: HTMLElement; direction: SwipeDirection }) => number)
    | undefined
  canStart?:
    | ((position: { x: number; y: number }, details: SwipeDismissStartDetails) => boolean)
    | undefined
  ignoreScrollableAncestors?: boolean | undefined
  ignoreSelectorWhenTouch?: boolean | undefined
  trackDrag?: boolean | undefined
  onSwipeStart?: ((event: PointerEvent | TouchEvent) => void) | undefined
  onProgress?: ((progress: number, details?: SwipeDismissProgressDetails) => void) | undefined
  onCancel?: ((event: PointerEvent | TouchEvent) => void) | undefined
  onSwipingChange?: ((swiping: boolean) => void) | undefined
  onRelease?:
    | ((details: {
        event: PointerEvent | TouchEvent
        direction: SwipeDirection | undefined
        deltaX: number
        deltaY: number
        velocityX: number
        velocityY: number
        releaseVelocityX: number
        releaseVelocityY: number
      }) => boolean | void)
    | undefined
  onDismiss?:
    | ((event: PointerEvent | TouchEvent, details: { direction: SwipeDirection }) => void)
    | undefined
}

export interface SwipeDismissController {
  swiping: Accessor<boolean>
  swipeDirection: Accessor<SwipeDirection | undefined>
  dragDismissed: Accessor<boolean>
  onPointerDown: (event: PointerEvent) => void
  onPointerMove: (event: PointerEvent) => void
  onPointerUp: (event: PointerEvent) => void
  onPointerCancel: (event: PointerEvent) => void
  onTouchStart: (event: TouchEvent) => void
  onTouchMove: (event: TouchEvent) => void
  onTouchEnd: (event: TouchEvent) => void
  onTouchCancel: (event: TouchEvent) => void
  moveNative: (nativeEvent: TouchEvent, currentTarget: HTMLElement) => void
  getDragStyles: () => JSX.CSSProperties
  reset: () => void
}

function getPrimaryPointerPosition(event: PointerEvent | TouchEvent) {
  if ('touches' in event) {
    const touch = event.touches[0]
    return touch ? { x: touch.clientX, y: touch.clientY } : null
  }
  return { x: event.clientX, y: event.clientY }
}

function isTouchLikeEvent(event: PointerEvent | TouchEvent): boolean {
  if ('touches' in event) {
    return true
  }
  return event.pointerType === 'touch'
}

export function createSwipeDismiss(options: CreateSwipeDismissOptions): SwipeDismissController {
  const {
    enabled,
    directions,
    element: getElement,
    movementCssVars,
    canStart,
    ignoreSelectorWhenTouch = true,
    ignoreScrollableAncestors = false,
    swipeThreshold: swipeThresholdProp,
    onDismiss,
    onProgress,
    onCancel,
    onSwipeStart,
    onRelease,
    onSwipingChange,
    trackDrag = true,
  } = options

  const swipeThresholdDefault = Math.max(
    0,
    typeof swipeThresholdProp === 'number' ? swipeThresholdProp : DEFAULT_SWIPE_THRESHOLD,
  )

  const [currentSwipeDirection, setCurrentSwipeDirection] = createSignal<
    SwipeDirection | undefined
  >(undefined)
  const [isSwiping, setIsSwiping] = createSignal(false)
  const [dragDismissed, setDragDismissed] = createSignal(false)

  let dragStartPos = { x: 0, y: 0 }
  let dragOffset = { x: 0, y: 0 }
  let lastMovePos: { x: number; y: number } | null = null
  let initialTransform = { x: 0, y: 0, scale: 1 }
  let intendedSwipeDirection: SwipeDirection | undefined
  let maxSwipeDisplacement = 0
  let cancelledSwipe = false
  let swipeCancelBaseline = { x: 0, y: 0 }
  let isFirstPointerMove = false
  let pendingSwipe = false
  let pendingSwipeStartPos: { x: number; y: number } | null = null
  let swipeFromScrollable = false
  let sawPrimaryButtonsOnMove = false
  let elementSize = { width: 0, height: 0 }
  let swipeProgress = 0
  let swipeThreshold = swipeThresholdDefault
  let swipeThresholdFn:
    | ((details: { element: HTMLElement; direction: SwipeDirection }) => number)
    | null = null
  let swipeStartTime: number | null = null
  let lastDragSample: { x: number; y: number; time: number } | null = null
  let hasStationarySample = false
  let lastDragVelocity = { x: 0, y: 0 }
  let lastProgressDetails: SwipeDismissProgressDetails | null = null
  let isSwipingRef = false
  let dragStyleSnapshot: [string, string] | null = null

  function getDirections(): ReadonlyArray<SwipeDirection> {
    return directions()
  }

  function getPrimaryDirection(): SwipeDirection | undefined {
    const dirs = getDirections()
    return dirs.length === 1 ? dirs[0] : undefined
  }

  function getScrollAxis(): ScrollAxis {
    const dirs = getDirections()
    return dirs.includes('left') || dirs.includes('right') ? 'horizontal' : 'vertical'
  }

  function setSwiping(nextSwiping: boolean) {
    if (isSwipingRef === nextSwiping) {
      return
    }
    isSwipingRef = nextSwiping
    setIsSwiping(nextSwiping)
    onSwipingChange?.(nextSwiping)
  }

  function resolveSwipeThreshold(direction: SwipeDirection | undefined) {
    if (!direction) {
      return
    }
    const element = getElement()
    if (!element || !swipeThresholdFn) {
      return
    }
    const value = swipeThresholdFn({ element, direction })
    swipeThreshold = Math.max(0, value)
  }

  function updateSwipeProgress(progress: number, details?: SwipeDismissProgressDetails) {
    const nextProgress = Number.isFinite(progress) ? clamp(progress, 0, 1) : 0
    const progressChanged = nextProgress !== swipeProgress
    let detailsChanged = false

    if (details) {
      detailsChanged =
        !lastProgressDetails ||
        lastProgressDetails.deltaX !== details.deltaX ||
        lastProgressDetails.deltaY !== details.deltaY ||
        lastProgressDetails.direction !== details.direction
    }

    if (!progressChanged && !detailsChanged) {
      return
    }

    swipeProgress = nextProgress
    if (details) {
      lastProgressDetails = details
    } else if (progressChanged) {
      lastProgressDetails = null
    }
    onProgress?.(nextProgress, details)
  }

  function syncDragStyles(swiping: boolean) {
    const element = getElement()
    if (!trackDrag || !element) {
      if (!swiping) {
        dragStyleSnapshot = null
      }
      return
    }

    const style = element.style
    if (swiping) {
      if (!dragStyleSnapshot) {
        dragStyleSnapshot = [style.transition, style.transform]
      }
      style.transition = 'none'
    } else if (dragStyleSnapshot) {
      ;[style.transition, style.transform] = dragStyleSnapshot
      dragStyleSnapshot = null
    }

    const deltaX = dragOffset.x - initialTransform.x
    const deltaY = dragOffset.y - initialTransform.y

    if (swiping) {
      style.transform = getDragTransform(dragOffset, initialTransform.scale)
    }

    style.setProperty(movementCssVars.x, `${deltaX}px`)
    style.setProperty(movementCssVars.y, `${deltaY}px`)
  }

  function recordDragSample(offset: { x: number; y: number }, timeStamp: number | null) {
    if (timeStamp === null) {
      return
    }

    if (lastDragSample && timeStamp > lastDragSample.time) {
      const stationary =
        Math.abs(offset.x - lastDragSample.x) < MIN_VELOCITY_SAMPLE_DISTANCE &&
        Math.abs(offset.y - lastDragSample.y) < MIN_VELOCITY_SAMPLE_DISTANCE
      const skipSample = stationary && !hasStationarySample
      hasStationarySample = stationary
      if (skipSample) {
        return
      }

      const durationMs = Math.max(timeStamp - lastDragSample.time, MIN_RELEASE_VELOCITY_DURATION_MS)
      lastDragVelocity = {
        x: (offset.x - lastDragSample.x) / durationMs,
        y: (offset.y - lastDragSample.y) / durationMs,
      }
    }

    lastDragSample = { x: offset.x, y: offset.y, time: timeStamp }
  }

  function reset() {
    setCurrentSwipeDirection(undefined)
    setSwiping(false)
    setDragDismissed(false)
    updateSwipeProgress(0)

    swipeThreshold = swipeThresholdDefault
    swipeThresholdFn = null
    dragStartPos = { x: 0, y: 0 }
    dragOffset = { x: 0, y: 0 }
    initialTransform = { x: 0, y: 0, scale: 1 }
    intendedSwipeDirection = undefined
    maxSwipeDisplacement = 0
    cancelledSwipe = false
    swipeCancelBaseline = { x: 0, y: 0 }
    isFirstPointerMove = false
    lastMovePos = null
    pendingSwipe = false
    pendingSwipeStartPos = null
    swipeFromScrollable = false
    sawPrimaryButtonsOnMove = false
    elementSize = { width: 0, height: 0 }
    swipeStartTime = null
    lastDragSample = null
    hasStationarySample = false
    lastDragVelocity = { x: 0, y: 0 }
    lastProgressDetails = null
    syncDragStyles(false)
  }

  function getTargetAtPoint(position: { x: number; y: number }, event: Event): HTMLElement | null {
    const root = getElement()?.getRootNode()
    const elementAtPoint = getElementAtPoint(root, position.x, position.y)
    const target = elementAtPoint ?? getEventTarget(event)
    return target instanceof Element ? (target as HTMLElement) : null
  }

  function findGestureScrollableTouchTarget(
    target: EventTarget | null,
    root: HTMLElement,
  ): HTMLElement | null {
    const scrollTarget = findScrollableTouchTarget(target, root, getScrollAxis())
    const doc = ownerDocument(scrollTarget)
    return scrollTarget === doc.body || scrollTarget === doc.documentElement ? null : scrollTarget
  }

  function clearPendingSwipeStartState() {
    pendingSwipe = false
    pendingSwipeStartPos = null
  }

  function resetPendingSwipeState() {
    clearPendingSwipeStartState()
    swipeFromScrollable = false
    lastMovePos = null
  }

  function startSwipeAtPosition(
    event: PointerEvent | TouchEvent,
    position: { x: number; y: number },
    startOptions?: {
      ignoreScrollableTarget?: boolean | undefined
      ignoreScrollableAncestors?: boolean | undefined
    },
  ): boolean {
    swipeFromScrollable = false
    const touchLike = isTouchLikeEvent(event)
    const target = getTargetAtPoint(position, event)

    const doc = ownerDocument(getElement())
    const body = doc.body

    const scrollableTarget =
      touchLike && body ? findGestureScrollableTouchTarget(target, body) : null
    const ignoreScrollableTarget = startOptions?.ignoreScrollableTarget ?? false
    if (scrollableTarget && !ignoreScrollableTarget) {
      return false
    }
    swipeFromScrollable = Boolean(scrollableTarget && ignoreScrollableTarget)

    const isInteractiveElement = closestComposed(target, DEFAULT_IGNORE_SELECTOR)
    if (isInteractiveElement && (!touchLike || ignoreSelectorWhenTouch)) {
      return false
    }

    const element = getElement()
    if (ignoreScrollableAncestors && element && target) {
      const ignoreAncestors = startOptions?.ignoreScrollableAncestors ?? false
      if (!ignoreAncestors && findScrollableAncestor(target, element, getScrollAxis()) !== null) {
        return false
      }
    }

    cancelledSwipe = false
    intendedSwipeDirection = undefined
    maxSwipeDisplacement = 0

    dragStartPos = position
    swipeStartTime = getValidTimeStamp(event.timeStamp)
    lastDragSample = null
    hasStationarySample = false
    lastDragVelocity = { x: 0, y: 0 }
    swipeCancelBaseline = position
    lastMovePos = position
    swipeThreshold = swipeThresholdDefault
    swipeThresholdFn = typeof swipeThresholdProp === 'function' ? swipeThresholdProp : null

    if (element) {
      elementSize = { width: element.offsetWidth, height: element.offsetHeight }
      resolveSwipeThreshold(getPrimaryDirection())
      const transform = getElementTransform(element)

      initialTransform = transform
      dragOffset = { x: transform.x, y: transform.y }
      recordDragSample({ x: transform.x, y: transform.y }, swipeStartTime)

      if (!('touches' in event)) {
        safelyChangePointerCapture(element, event.pointerId, 'setPointerCapture')
      }
    }

    onSwipeStart?.(event)

    setSwiping(true)
    isFirstPointerMove = true
    updateSwipeProgress(0)
    syncDragStyles(true)

    return true
  }

  function cancelSwipeInteraction(event: PointerEvent | TouchEvent) {
    resetPendingSwipeState()

    if (!isSwipingRef) {
      return
    }

    setSwiping(false)

    dragOffset = { x: initialTransform.x, y: initialTransform.y }
    setCurrentSwipeDirection(undefined)
    sawPrimaryButtonsOnMove = false
    syncDragStyles(false)

    const element = getElement()
    if (element && 'pointerId' in event) {
      safelyChangePointerCapture(element, event.pointerId, 'releasePointerCapture')
    }

    updateSwipeProgress(0, {
      deltaX: 0,
      deltaY: 0,
      direction: undefined,
    })

    onCancel?.(event)
  }

  function canSwipeFromScrollEdgeOnPendingMove(
    scrollTarget: HTMLElement,
    deltaX: number,
    deltaY: number,
  ): boolean | null {
    const dirs = getDirections()
    const hasVertical = dirs.includes('up') || dirs.includes('down')
    const hasHorizontal = dirs.includes('left') || dirs.includes('right')

    const canSwipeOnAxis = (
      delta: number,
      scrollOffset: number,
      maxScrollOffset: number,
      towardStart: SwipeDirection,
      towardEnd: SwipeDirection,
    ) =>
      (delta > 0 && scrollOffset <= 0 && dirs.includes(towardStart)) ||
      (delta < 0 && scrollOffset >= Math.max(0, maxScrollOffset) && dirs.includes(towardEnd))

    if (hasVertical && deltaY !== 0) {
      return canSwipeOnAxis(
        deltaY,
        scrollTarget.scrollTop,
        scrollTarget.scrollHeight - scrollTarget.clientHeight,
        'down',
        'up',
      )
    }

    if (hasHorizontal && deltaX !== 0) {
      return canSwipeOnAxis(
        deltaX,
        scrollTarget.scrollLeft,
        scrollTarget.scrollWidth - scrollTarget.clientWidth,
        'right',
        'left',
      )
    }

    return null
  }

  function handleStart(event: PointerEvent | TouchEvent) {
    if (!enabled()) {
      return
    }

    if (event.defaultPrevented) {
      return
    }

    if (!('touches' in event) && event.button !== 0) {
      return
    }

    const startPos = getPrimaryPointerPosition(event)
    if (!startPos) {
      return
    }

    pendingSwipe = true
    pendingSwipeStartPos = startPos
    swipeFromScrollable = false
    sawPrimaryButtonsOnMove = !('touches' in event)

    const allowedToStart = canStart
      ? canStart(startPos, {
          nativeEvent: event,
          direction: getPrimaryDirection(),
        })
      : true
    if (!allowedToStart) {
      return
    }

    if (startSwipeAtPosition(event, startPos)) {
      clearPendingSwipeStartState()
    }
  }

  function handleMoveCore(
    event: PointerEvent | TouchEvent,
    position: { x: number; y: number },
    movement: { x: number; y: number },
    boundaryElement?: HTMLElement,
  ) {
    if (!enabled() || !isSwipingRef) {
      return
    }

    const target = getEventTarget(event) as HTMLElement | null
    if (isTouchLikeEvent(event) && !swipeFromScrollable) {
      const boundary = boundaryElement ?? (event.currentTarget as HTMLElement | null)
      if (boundary && findGestureScrollableTouchTarget(target, boundary)) {
        return
      }
    }

    if (!('touches' in event) && event.cancelable) {
      event.preventDefault()
    }

    if (isFirstPointerMove) {
      isFirstPointerMove = false
      if (trackDrag) {
        dragStartPos = position
        const moveTime = getValidTimeStamp(event.timeStamp)
        if (moveTime !== null) {
          swipeStartTime = moveTime
        }
        lastDragSample = null
        hasStationarySample = false
      }
    }

    swipeCancelBaseline = updateSwipeCancelBaseline(swipeCancelBaseline, position, movement)

    const deltaX = position.x - dragStartPos.x
    const deltaY = position.y - dragStartPos.y
    const cancelDeltaY = position.y - swipeCancelBaseline.y
    const cancelDeltaX = position.x - swipeCancelBaseline.x

    const dirs = getDirections()
    const hasHorizontal = dirs.includes('left') || dirs.includes('right')
    const hasVertical = dirs.includes('up') || dirs.includes('down')

    if (!intendedSwipeDirection) {
      let candidate: SwipeDirection
      if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        candidate = deltaX > 0 ? 'right' : 'left'
      } else {
        candidate = deltaY > 0 ? 'down' : 'up'
      }
      if (dirs.includes(candidate)) {
        intendedSwipeDirection = candidate
        maxSwipeDisplacement = getDisplacement(candidate, deltaX, deltaY)
        setCurrentSwipeDirection(candidate)
        resolveSwipeThreshold(candidate)
      }
    } else {
      const direction = intendedSwipeDirection
      const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY)
      if (currentDisplacement > swipeThreshold) {
        cancelledSwipe = false
        setCurrentSwipeDirection(direction)
      } else if (shouldCancelReverseSwipe(dirs, maxSwipeDisplacement, currentDisplacement)) {
        cancelledSwipe = true
      }
    }

    const dampedDelta = applyDirectionalDamping(deltaX, deltaY, dirs)
    let newOffsetX = initialTransform.x
    let newOffsetY = initialTransform.y

    if (hasHorizontal) {
      newOffsetX += dampedDelta.x
    }
    if (hasVertical) {
      newOffsetY += dampedDelta.y
    }

    const offsetChanged = newOffsetX !== dragOffset.x || newOffsetY !== dragOffset.y
    dragOffset = { x: newOffsetX, y: newOffsetY }
    if (offsetChanged) {
      syncDragStyles(true)
    }

    recordDragSample({ x: newOffsetX, y: newOffsetY }, getValidTimeStamp(event.timeStamp))
    const dragDeltaX = newOffsetX - initialTransform.x
    const dragDeltaY = newOffsetY - initialTransform.y
    const progressDetails: SwipeDismissProgressDetails = {
      deltaX: dragDeltaX,
      deltaY: dragDeltaY,
      direction: intendedSwipeDirection,
    }

    let progress = 0
    const progressDirection = getPrimaryDirection() ?? intendedSwipeDirection
    if (progressDirection) {
      const size =
        progressDirection === 'left' || progressDirection === 'right'
          ? elementSize.width
          : elementSize.height
      const scale = initialTransform.scale || 1
      const progressDisplacement = getDisplacement(progressDirection, dragDeltaX, dragDeltaY)
      if (size > 0 && scale > 0 && progressDisplacement > 0) {
        progress = progressDisplacement / (size * scale)
      }
    }

    updateSwipeProgress(progress, progressDetails)
  }

  function handleEnd(event: PointerEvent | TouchEvent) {
    if (!enabled()) {
      return
    }

    const deltaX = dragOffset.x - initialTransform.x
    const deltaY = dragOffset.y - initialTransform.y
    const progressDetails: SwipeDismissProgressDetails = {
      deltaX,
      deltaY,
      direction: intendedSwipeDirection,
    }

    if (!isSwipingRef) {
      resetPendingSwipeState()
      updateSwipeProgress(0, progressDetails)
      return
    }

    setSwiping(false)
    resetPendingSwipeState()
    sawPrimaryButtonsOnMove = false

    const element = getElement()
    if (element && !('touches' in event)) {
      safelyChangePointerCapture(element, event.pointerId, 'releasePointerCapture')
    }

    const startTime = swipeStartTime
    const endTime = getValidTimeStamp(event.timeStamp)
    const durationMs =
      startTime !== null && endTime !== null && endTime > startTime ? endTime - startTime : 0
    const velocityDurationMs = durationMs > 0 ? Math.max(durationMs, MIN_VELOCITY_DURATION_MS) : 0
    const velocityX = velocityDurationMs > 0 ? deltaX / velocityDurationMs : 0
    const velocityY = velocityDurationMs > 0 ? deltaY / velocityDurationMs : 0

    let releaseVelocityX = lastDragVelocity.x
    let releaseVelocityY = lastDragVelocity.y
    if (lastDragSample && endTime !== null && endTime >= lastDragSample.time) {
      const ageMs = endTime - lastDragSample.time
      if (ageMs <= MAX_RELEASE_VELOCITY_AGE_MS) {
        const sampleDurationMs = Math.max(ageMs, MIN_RELEASE_VELOCITY_DURATION_MS)
        const deltaFromLastSampleX = dragOffset.x - lastDragSample.x
        const deltaFromLastSampleY = dragOffset.y - lastDragSample.y
        const sampleVelocityX = deltaFromLastSampleX / sampleDurationMs
        const sampleVelocityY = deltaFromLastSampleY / sampleDurationMs
        if (Math.abs(deltaFromLastSampleX) >= MIN_VELOCITY_SAMPLE_DISTANCE) {
          releaseVelocityX = sampleVelocityX
        }
        if (Math.abs(deltaFromLastSampleY) >= MIN_VELOCITY_SAMPLE_DISTANCE) {
          releaseVelocityY = sampleVelocityY
        }
      } else {
        releaseVelocityX = 0
        releaseVelocityY = 0
      }
    }

    const releaseDecision = onRelease?.({
      event,
      direction: intendedSwipeDirection,
      deltaX,
      deltaY,
      velocityX,
      velocityY,
      releaseVelocityX,
      releaseVelocityY,
    })
    const hasReleaseDecision = typeof releaseDecision === 'boolean'

    let shouldClose = false
    let dismissDirection: SwipeDirection | undefined

    if (hasReleaseDecision) {
      shouldClose = releaseDecision
      dismissDirection = intendedSwipeDirection ?? getPrimaryDirection()
    } else if (!cancelledSwipe) {
      dismissDirection = getDismissDirection(getDirections(), deltaX, deltaY, swipeThreshold)
      shouldClose = dismissDirection !== undefined
    }

    if (shouldClose && dismissDirection) {
      setCurrentSwipeDirection(dismissDirection)
      setDragDismissed(true)
      syncDragStyles(false)
      onDismiss?.(event, { direction: dismissDirection })
    } else {
      dragOffset = { x: initialTransform.x, y: initialTransform.y }
      setCurrentSwipeDirection(undefined)
      syncDragStyles(false)
      updateSwipeProgress(0, progressDetails)
    }
  }

  function handleMove(event: PointerEvent | TouchEvent, boundaryElement?: HTMLElement) {
    const currentPos = getPrimaryPointerPosition(event)
    if (!currentPos) {
      return
    }

    let endAfterMove = false

    if (!('touches' in event)) {
      const hasPrimaryButton = hasPrimaryMouseButton(event.buttons)
      if (hasPrimaryButton) {
        sawPrimaryButtonsOnMove = true
      }

      if (event.buttons !== 0 && !hasPrimaryButton) {
        cancelSwipeInteraction(event)
        return
      }

      if (event.buttons === 0 && sawPrimaryButtonsOnMove) {
        if (!isSwipingRef) {
          handleEnd(event)
          return
        }
        endAfterMove = true
      }
    }

    if (!isSwipingRef && pendingSwipe) {
      if (!isTouchLikeEvent(event) && event.defaultPrevented) {
        resetPendingSwipeState()
        return
      }

      const allowedToStart = canStart
        ? canStart(currentPos, {
            nativeEvent: event,
            direction: getPrimaryDirection(),
          })
        : true

      if (allowedToStart) {
        const pendingStartPos = pendingSwipeStartPos
        let ignoreScrollableOnStart = false
        if (isTouchLikeEvent(event)) {
          const element = getElement()
          if (pendingStartPos && element) {
            const target = getTargetAtPoint(currentPos, event)
            const doc = ownerDocument(element)
            const body = doc.body
            const scrollTarget = body ? findGestureScrollableTouchTarget(target, body) : null

            if (
              scrollTarget &&
              (containsComposed(element, scrollTarget) || containsComposed(scrollTarget, element))
            ) {
              const deltaX = currentPos.x - pendingStartPos.x
              const deltaY = currentPos.y - pendingStartPos.y
              const canSwipeFromEdge = canSwipeFromScrollEdgeOnPendingMove(
                scrollTarget,
                deltaX,
                deltaY,
              )

              if (canSwipeFromEdge === false) {
                return
              }

              if (canSwipeFromEdge === true) {
                ignoreScrollableOnStart = true
              }
            }
          }
        }

        const started = startSwipeAtPosition(event, currentPos, {
          ignoreScrollableTarget: ignoreScrollableOnStart,
          ignoreScrollableAncestors: ignoreScrollableOnStart,
        })
        if (started) {
          if (pendingStartPos && ignoreScrollableOnStart) {
            clearPendingSwipeStartState()
            dragStartPos = pendingStartPos
            swipeCancelBaseline = pendingStartPos
            lastMovePos = pendingStartPos
            isFirstPointerMove = false
          } else {
            clearPendingSwipeStartState()
            swipeFromScrollable = false
          }
        }
      }
    }

    const movement =
      lastMovePos === null
        ? { x: 0, y: 0 }
        : { x: currentPos.x - lastMovePos.x, y: currentPos.y - lastMovePos.y }

    lastMovePos = currentPos
    handleMoveCore(event, currentPos, movement, boundaryElement)

    if (endAfterMove && !('touches' in event)) {
      handleEnd(event)
    }
  }

  function moveNative(nativeEvent: TouchEvent, currentTarget: HTMLElement) {
    handleMove(nativeEvent, currentTarget)
  }

  function getDragStyles(): JSX.CSSProperties {
    const swiping = isSwipingRef
    const deltaX = dragOffset.x - initialTransform.x
    const deltaY = dragOffset.y - initialTransform.y

    if (!swiping && deltaX === 0 && deltaY === 0 && !dragDismissed()) {
      return {
        [movementCssVars.x]: '0px',
        [movementCssVars.y]: '0px',
      } as JSX.CSSProperties
    }

    return {
      transition: swiping ? 'none' : undefined,
      transform: swiping ? getDragTransform(dragOffset, initialTransform.scale) : undefined,
      [movementCssVars.x]: `${deltaX}px`,
      [movementCssVars.y]: `${deltaY}px`,
    } as JSX.CSSProperties
  }

  return {
    swiping: isSwiping,
    swipeDirection: currentSwipeDirection,
    dragDismissed,
    onPointerDown: (e) => {
      if (enabled()) {
        handleStart(e)
      }
    },
    onPointerMove: (e) => {
      if (enabled()) {
        handleMove(e)
      }
    },
    onPointerUp: (e) => {
      if (enabled()) {
        handleEnd(e)
      }
    },
    onPointerCancel: (e) => {
      if (enabled()) {
        cancelSwipeInteraction(e)
      }
    },
    onTouchStart: (e) => {
      if (enabled()) {
        handleStart(e)
      }
    },
    onTouchMove: (e) => {
      if (enabled()) {
        handleMove(e)
      }
    },
    onTouchEnd: (e) => {
      if (enabled()) {
        handleEnd(e)
      }
    },
    onTouchCancel: (e) => {
      if (enabled()) {
        cancelSwipeInteraction(e)
      }
    },
    moveNative,
    getDragStyles,
    reset,
  }
}
