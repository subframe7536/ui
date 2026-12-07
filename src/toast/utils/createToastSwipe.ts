import type { Accessor } from 'solid-js'
import { createEffect, createSignal, onCleanup, untrack } from 'solid-js'

import {
  containsComposed,
  getEventTarget,
  safelyChangePointerCapture,
} from '../../internals/overlay/dom'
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

type SwipeIntent =
  | { readonly kind: 'undetermined' }
  | {
      readonly kind: 'locked'
      readonly direction: SwipeDirection
      maxDisplacement: number
      cancelled: boolean
    }

type ToastSwipeSession =
  | { readonly status: 'idle' }
  | {
      readonly status: 'swiping'
      readonly pointerId: number
      readonly abortController: AbortController
      readonly initialTransform: { x: number; y: number; scale: number }
      dragStartPos: { x: number; y: number }
      swipeCancelBaseline: { x: number; y: number }
      dragOffset: { x: number; y: number }
      isFirstPointerMove: boolean
      isRealSwipe: boolean
      lockedDirection: 'horizontal' | 'vertical' | null
      intent: SwipeIntent
    }

const IDLE_SESSION: ToastSwipeSession = { status: 'idle' }

/**
 * Manages pointer swipe-to-dismiss gestures, damping, direction locking, and reset state for a toast.
 */
export function createToastSwipe(options: CreateToastSwipeOptions): ToastSwipeController {
  const swipeEnabled = () => options.swipeDirections().length > 0

  const [currentSwipeDirection, setCurrentSwipeDirection] = createSignal<
    SwipeDirection | undefined
  >(undefined)
  const [isSwiping, setIsSwiping] = createSignal(false)
  const [dragOffset, setDragOffset] = createSignal({ x: 0, y: 0 })
  const [initialTransform, setInitialTransform] = createSignal({ x: 0, y: 0, scale: 1 })

  let session: ToastSwipeSession = IDLE_SESSION

  function setResolvedDragOffset(nextDragOffset: { x: number; y: number }) {
    if (session.status === 'swiping') {
      session.dragOffset = nextDragOffset
    }
    setDragOffset(nextDragOffset)
  }

  function resetSwipe() {
    setCurrentSwipeDirection(undefined)
    setInitialTransform({ x: 0, y: 0, scale: 1 })
    setResolvedDragOffset({ x: 0, y: 0 })
  }

  onCleanup(() => {
    if (session.status === 'swiping') {
      session.abortController.abort()
      session = IDLE_SESSION
    }
  })

  // Non-passive touchmove listener blocks native scrolling while dragging on iOS.
  createEffect(
    () => [swipeEnabled(), options.element()] as const,
    ([enabled, element]) => {
      if (!enabled || !element) {
        return
      }

      function preventDefaultTouchMove(event: TouchEvent) {
        const target = getEventTarget(event) as Node | null
        if (session.status !== 'swiping' || !target || !containsComposed(element!, target)) {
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
    if (session.status !== 'swiping' || event.pointerId !== session.pointerId) {
      return
    }

    const active = session
    session = IDLE_SESSION
    active.abortController.abort()
    setIsSwiping(false)

    const deltaX = active.dragOffset.x - active.initialTransform.x
    const deltaY = active.dragOffset.y - active.initialTransform.y
    const dirs = untrack(options.swipeDirections)
    const cancelledSwipe = active.intent.kind === 'locked' && active.intent.cancelled
    const dismissDirection =
      event.type === 'pointercancel' || cancelledSwipe
        ? undefined
        : getDismissDirection(dirs, deltaX, deltaY, SWIPE_THRESHOLD)

    if (dismissDirection) {
      setCurrentSwipeDirection(dismissDirection)
      options.onDismiss()
    } else {
      setResolvedDragOffset({ x: active.initialTransform.x, y: active.initialTransform.y })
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

    const target = getEventTarget(event) as HTMLElement | null
    const isInteractiveElement =
      target &&
      typeof target.closest === 'function' &&
      target.closest(`button,a,input,textarea,[role="button"],${TOAST_SWIPE_IGNORE_SELECTOR}`)

    if (isInteractiveElement) {
      return
    }

    if (session.status === 'swiping') {
      session.abortController.abort()
    }

    const dragStartPos = { x: event.clientX, y: event.clientY }
    const element = event.currentTarget as HTMLElement
    const transform = getElementTransform(element)
    const abortController = new AbortController()

    session = {
      status: 'swiping',
      pointerId: event.pointerId,
      abortController,
      initialTransform: transform,
      dragStartPos,
      swipeCancelBaseline: dragStartPos,
      dragOffset: { x: transform.x, y: transform.y },
      isFirstPointerMove: true,
      isRealSwipe: false,
      lockedDirection: null,
      intent: { kind: 'undetermined' },
    }

    setInitialTransform(transform)
    setDragOffset({ x: transform.x, y: transform.y })

    options.onSetHovering(true)
    setIsSwiping(true)

    const doc = element.ownerDocument
    doc.addEventListener('pointerup', handleSwipeEnd, { signal: abortController.signal })
    doc.addEventListener('pointercancel', handleSwipeEnd, { signal: abortController.signal })

    safelyChangePointerCapture(element, event.pointerId, 'setPointerCapture')
  }

  function handlePointerMove(event: PointerEvent) {
    if (
      !untrack(swipeEnabled) ||
      session.status !== 'swiping' ||
      event.pointerId !== session.pointerId
    ) {
      return
    }

    event.preventDefault()

    if (session.isFirstPointerMove) {
      session.dragStartPos = { x: event.clientX, y: event.clientY }
      session.isFirstPointerMove = false
    }

    const { clientY, clientX, movementX, movementY } = event

    session.swipeCancelBaseline = updateSwipeCancelBaseline(
      session.swipeCancelBaseline,
      { x: clientX, y: clientY },
      { x: movementX ?? 0, y: movementY ?? 0 },
    )

    const deltaX = clientX - session.dragStartPos.x
    const deltaY = clientY - session.dragStartPos.y
    const cancelDeltaY = clientY - session.swipeCancelBaseline.y
    const cancelDeltaX = clientX - session.swipeCancelBaseline.x

    const dirs = untrack(options.swipeDirections)
    const hasHorizontal = dirs.includes('left') || dirs.includes('right')
    const hasVertical = dirs.includes('up') || dirs.includes('down')

    if (!session.isRealSwipe && Math.hypot(deltaX, deltaY) >= MIN_DRAG_THRESHOLD) {
      session.isRealSwipe = true
      if (hasHorizontal && hasVertical) {
        session.lockedDirection = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical'
      }
    }

    if (session.intent.kind === 'undetermined') {
      let candidate: SwipeDirection | undefined
      if (session.lockedDirection === 'vertical') {
        if (deltaY !== 0) {
          candidate = deltaY > 0 ? 'down' : 'up'
        }
      } else if (session.lockedDirection === 'horizontal') {
        if (deltaX !== 0) {
          candidate = deltaX > 0 ? 'right' : 'left'
        }
      } else if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        candidate = deltaX > 0 ? 'right' : 'left'
      } else {
        candidate = deltaY > 0 ? 'down' : 'up'
      }

      if (candidate && dirs.includes(candidate)) {
        session.intent = {
          kind: 'locked',
          direction: candidate,
          maxDisplacement: getDisplacement(candidate, deltaX, deltaY),
          cancelled: false,
        }
        setCurrentSwipeDirection(candidate)
      }
    } else {
      const { direction } = session.intent
      const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY)
      session.intent.maxDisplacement = Math.max(session.intent.maxDisplacement, currentDisplacement)

      if (currentDisplacement > SWIPE_THRESHOLD) {
        session.intent.cancelled = false
        setCurrentSwipeDirection(direction)
      } else if (
        shouldCancelReverseSwipe(dirs, session.intent.maxDisplacement, currentDisplacement)
      ) {
        session.intent.cancelled = true
      }
    }

    const dampedDelta = applyDirectionalDamping(deltaX, deltaY, dirs)
    let newOffsetX = session.initialTransform.x
    let newOffsetY = session.initialTransform.y

    if (session.lockedDirection !== 'vertical' && hasHorizontal) {
      newOffsetX += dampedDelta.x
    }

    if (session.lockedDirection !== 'horizontal' && hasVertical) {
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
