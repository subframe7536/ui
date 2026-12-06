import type { Accessor } from 'solid-js'
import { createEffect, createSignal, onCleanup, untrack } from 'solid-js'

import { containsComposed } from '../../internals/overlay/dom'
import {
  applyDirectionalDamping,
  getDismissDirection,
  getDisplacement,
  getElementTransform,
  shouldCancelReverseSwipe,
  updateSwipeCancelBaseline,
} from '../../internals/overlay/swipe-math'
import type { SwipeDirection } from '../../internals/overlay/swipe-math'

const SWIPE_THRESHOLD = 40
const MIN_DRAG_THRESHOLD = 1
const TOAST_SWIPE_IGNORE_SELECTOR = '[data-base-ui-swipe-ignore],[data-swipe-ignore]'

export interface CreateToastSwipeOptions {
  element: Accessor<HTMLDivElement | null>
  swipeDirections: Accessor<Array<SwipeDirection>>
  onDismiss: () => void
  onPauseTimers: () => void
  onSetHovering: (hovering: boolean) => void
}

export interface ToastSwipeController {
  currentSwipeDirection: Accessor<SwipeDirection | undefined>
  isSwiping: Accessor<boolean>
  dragOffset: Accessor<{ x: number; y: number }>
  initialTransform: Accessor<{ x: number; y: number; scale: number }>
  resetSwipe: () => void
  handlePointerDown: (event: PointerEvent) => void
  handlePointerMove: (event: PointerEvent) => void
  handleSwipeEnd: (event: PointerEvent) => void
}

/**
 * Manages pointer swipe-to-dismiss gestures, damping, direction locking, and reset state for a toast.
 */
export function createToastSwipe(options: CreateToastSwipeOptions): ToastSwipeController {
  const swipeEnabled = () => options.swipeDirections().length > 0

  const [currentSwipeDirection, setCurrentSwipeDirection] = createSignal<
    SwipeDirection | undefined
  >(undefined)
  const [isSwiping, setIsSwiping] = createSignal(false)
  const [isRealSwipe, setIsRealSwipe] = createSignal(false)
  const [dragOffset, setDragOffset] = createSignal({ x: 0, y: 0 })
  const [initialTransform, setInitialTransform] = createSignal({ x: 0, y: 0, scale: 1 })
  const [lockedDirection, setLockedDirection] = createSignal<'horizontal' | 'vertical' | null>(null)

  let dragStartPos = { x: 0, y: 0 }
  let initialTransformSnapshot = { x: 0, y: 0, scale: 1 }
  let intendedSwipeDirection: SwipeDirection | undefined
  let maxSwipeDisplacement = 0
  let cancelledSwipe = false
  let swipeCancelBaseline = { x: 0, y: 0 }
  let isFirstPointerMove = false
  let dragOffsetSnapshot = { x: 0, y: 0 }
  let activePointerId: number | null = null
  let dragAbortController: AbortController | null = null

  function setResolvedDragOffset(nextDragOffset: { x: number; y: number }) {
    dragOffsetSnapshot = nextDragOffset
    setDragOffset(nextDragOffset)
  }

  function resetSwipe() {
    setCurrentSwipeDirection(undefined)
    setInitialTransform({ x: 0, y: 0, scale: 1 })
    setResolvedDragOffset({ x: 0, y: 0 })
  }

  onCleanup(() => {
    dragAbortController?.abort()
    dragAbortController = null
  })

  // Non-passive touchmove listener blocks native scrolling while dragging on iOS.
  createEffect(
    () => [swipeEnabled(), options.element()] as const,
    ([enabled, element]) => {
      if (!enabled || !element) {
        return
      }

      function preventDefaultTouchMove(event: TouchEvent) {
        const target = (event.composedPath()[0] ?? event.target) as Node | null
        if (activePointerId === null || !target || !containsComposed(element!, target)) {
          return
        }
        event.preventDefault()
      }

      element.addEventListener('touchmove', preventDefaultTouchMove, { passive: false })
      return () => {
        element.removeEventListener('touchmove', preventDefaultTouchMove)
      }
    },
  )

  function handleSwipeEnd(event: PointerEvent) {
    if (event.pointerId !== activePointerId) {
      return
    }

    activePointerId = null
    dragAbortController?.abort()
    dragAbortController = null
    setIsSwiping(false)
    setIsRealSwipe(false)
    setLockedDirection(null)

    const deltaX = dragOffsetSnapshot.x - initialTransformSnapshot.x
    const deltaY = dragOffsetSnapshot.y - initialTransformSnapshot.y
    const dirs = untrack(options.swipeDirections)
    const dismissDirection =
      event.type === 'pointercancel' || cancelledSwipe
        ? undefined
        : getDismissDirection(dirs, deltaX, deltaY, SWIPE_THRESHOLD)

    if (dismissDirection) {
      setCurrentSwipeDirection(dismissDirection)
      options.onDismiss()
    } else {
      setResolvedDragOffset({ x: initialTransformSnapshot.x, y: initialTransformSnapshot.y })
      setCurrentSwipeDirection(undefined)
    }
  }

  function handlePointerDown(event: PointerEvent) {
    if (!untrack(swipeEnabled)) {
      return
    }
    if (event.button !== 0) {
      return
    }

    if (event.pointerType === 'touch') {
      options.onPauseTimers()
    }

    const target = (event.composedPath()[0] ?? event.target) as HTMLElement | null
    const isInteractiveElement =
      target &&
      typeof target.closest === 'function' &&
      target.closest(`button,a,input,textarea,[role="button"],${TOAST_SWIPE_IGNORE_SELECTOR}`)

    if (isInteractiveElement) {
      return
    }

    cancelledSwipe = false
    intendedSwipeDirection = undefined
    maxSwipeDisplacement = 0
    activePointerId = event.pointerId
    dragStartPos = { x: event.clientX, y: event.clientY }
    swipeCancelBaseline = dragStartPos

    const element = event.currentTarget as HTMLElement
    const transform = getElementTransform(element)
    initialTransformSnapshot = transform
    setInitialTransform(transform)
    setResolvedDragOffset({ x: transform.x, y: transform.y })

    options.onSetHovering(true)
    setIsSwiping(true)
    setIsRealSwipe(false)
    setLockedDirection(null)
    isFirstPointerMove = true

    dragAbortController?.abort()
    const controller = new AbortController()
    dragAbortController = controller

    const doc = element.ownerDocument
    doc.addEventListener('pointerup', handleSwipeEnd, { signal: controller.signal })
    doc.addEventListener('pointercancel', handleSwipeEnd, { signal: controller.signal })

    if (typeof element.setPointerCapture === 'function') {
      try {
        element.setPointerCapture(event.pointerId)
      } catch {
        // Ignore NotFoundError for synthetic PointerEvents in tests.
      }
    }
  }

  function handlePointerMove(event: PointerEvent) {
    if (!untrack(swipeEnabled) || event.pointerId !== activePointerId) {
      return
    }

    event.preventDefault()

    if (isFirstPointerMove) {
      dragStartPos = { x: event.clientX, y: event.clientY }
      isFirstPointerMove = false
    }

    const { clientY, clientX, movementX, movementY } = event

    swipeCancelBaseline = updateSwipeCancelBaseline(
      swipeCancelBaseline,
      { x: clientX, y: clientY },
      { x: movementX ?? 0, y: movementY ?? 0 },
    )

    const deltaX = clientX - dragStartPos.x
    const deltaY = clientY - dragStartPos.y
    const cancelDeltaY = clientY - swipeCancelBaseline.y
    const cancelDeltaX = clientX - swipeCancelBaseline.x

    const dirs = untrack(options.swipeDirections)
    const hasHorizontal = dirs.includes('left') || dirs.includes('right')
    const hasVertical = dirs.includes('up') || dirs.includes('down')
    let resolvedLockedDirection = untrack(lockedDirection)

    if (!untrack(isRealSwipe) && Math.hypot(deltaX, deltaY) >= MIN_DRAG_THRESHOLD) {
      setIsRealSwipe(true)
      if (hasHorizontal && hasVertical) {
        resolvedLockedDirection = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical'
        setLockedDirection(resolvedLockedDirection)
      }
    }

    if (!intendedSwipeDirection) {
      let candidate: SwipeDirection | undefined
      if (resolvedLockedDirection === 'vertical') {
        if (deltaY !== 0) {
          candidate = deltaY > 0 ? 'down' : 'up'
        }
      } else if (resolvedLockedDirection === 'horizontal') {
        if (deltaX !== 0) {
          candidate = deltaX > 0 ? 'right' : 'left'
        }
      } else if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        candidate = deltaX > 0 ? 'right' : 'left'
      } else {
        candidate = deltaY > 0 ? 'down' : 'up'
      }

      if (candidate && dirs.includes(candidate)) {
        intendedSwipeDirection = candidate
        maxSwipeDisplacement = getDisplacement(candidate, deltaX, deltaY)
        setCurrentSwipeDirection(candidate)
      }
    } else {
      const direction = intendedSwipeDirection
      const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY)
      maxSwipeDisplacement = Math.max(maxSwipeDisplacement, currentDisplacement)

      if (currentDisplacement > SWIPE_THRESHOLD) {
        cancelledSwipe = false
        setCurrentSwipeDirection(direction)
      } else if (shouldCancelReverseSwipe(dirs, maxSwipeDisplacement, currentDisplacement)) {
        cancelledSwipe = true
      }
    }

    const dampedDelta = applyDirectionalDamping(deltaX, deltaY, dirs)
    let newOffsetX = initialTransformSnapshot.x
    let newOffsetY = initialTransformSnapshot.y

    if (resolvedLockedDirection !== 'vertical' && hasHorizontal) {
      newOffsetX += dampedDelta.x
    }

    if (resolvedLockedDirection !== 'horizontal' && hasVertical) {
      newOffsetY += dampedDelta.y
    }

    setResolvedDragOffset({ x: newOffsetX, y: newOffsetY })
  }

  return {
    currentSwipeDirection,
    isSwiping,
    dragOffset,
    initialTransform,
    resetSwipe,
    handlePointerDown,
    handlePointerMove,
    handleSwipeEnd,
  }
}
