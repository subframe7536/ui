import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed, getActiveElement } from '../../internals/overlay/dom'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useToastProviderContext } from '../provider/ToastProviderContext'
import type { ToastObject as ToastObjectType } from '../useToastManager'
import {
  applyDirectionalDamping,
  getDismissDirection,
  getDisplacement,
  getElementTransform,
  shouldCancelReverseSwipe,
  updateSwipeCancelBaseline,
} from '../utils/swipeMath'
import type { SwipeDirection } from '../utils/swipeMath'

import { ToastRootContext } from './ToastRootContext'
import * as ToastRootCssVars from './ToastRootCssVars'

const SWIPE_THRESHOLD = 40
const MIN_DRAG_THRESHOLD = 1
const TOAST_SWIPE_IGNORE_SELECTOR = '[data-base-ui-swipe-ignore],[data-swipe-ignore]'

export type ToastRootToastObject<Data extends object = any> = ToastObjectType<Data>

export interface ToastRootState extends Record<string, unknown> {
  /**
   * The transition status of the component.
   */
  transitionStatus: 'starting' | 'ending' | undefined
  /**
   * Whether the toasts in the viewport are expanded.
   */
  expanded: boolean
  /**
   * Whether the toast was limited because the toast limit was exceeded.
   */
  limited: boolean
  /**
   * The type of the toast.
   */
  type: string | undefined
  /**
   * Whether the toast is being swiped.
   */
  swiping: boolean
  /**
   * The direction the toast is being swiped.
   */
  swipeDirection: SwipeDirection | undefined
}

export interface ToastRootProps extends BaseUIComponentProps<'div', ToastRootState> {
  /**
   * The toast to render.
   */
  toast: ToastRootToastObject<any>
  /**
   * Direction(s) in which the toast can be swiped to dismiss.
   * @default ['down', 'right']
   */
  swipeDirection?: SwipeDirection | Array<SwipeDirection> | undefined
}

function getFiniteAnimations(element: HTMLElement): Array<Animation> {
  if (typeof element.getAnimations !== 'function') {
    return []
  }
  return element.getAnimations().filter((animation) => {
    const timing = animation.effect?.getComputedTiming()
    return timing ? Number.isFinite(timing.duration) : true
  })
}

/**
 * Groups all parts of an individual toast.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastRoot(props: ToastRootProps): JSX.Element {
  const ctx = useToastProviderContext()

  const toast = () => props.toast
  const isAnchored = () => toast().positionerProps?.anchor !== undefined

  const swipeDirections = createMemo<Array<SwipeDirection>>(() => {
    if (isAnchored()) {
      return []
    }
    const dir = props.swipeDirection ?? ['down', 'right']
    return Array.isArray(dir) ? dir : [dir]
  })

  const swipeEnabled = () => swipeDirections().length > 0

  const [currentSwipeDirection, setCurrentSwipeDirection] = createSignal<
    SwipeDirection | undefined
  >(undefined)
  const [isSwiping, setIsSwiping] = createSignal(false)
  const [isRealSwipe, setIsRealSwipe] = createSignal(false)
  const [dragOffset, setDragOffset] = createSignal({ x: 0, y: 0 })
  const [initialTransform, setInitialTransform] = createSignal({ x: 0, y: 0, scale: 1 })
  const [titleId, setTitleId] = createSignal<string | undefined>(undefined)
  const [descriptionId, setDescriptionId] = createSignal<string | undefined>(undefined)
  const [lockedDirection, setLockedDirection] = createSignal<'horizontal' | 'vertical' | null>(null)
  const [el, setEl] = createSignal<HTMLDivElement | null>(null)

  let lastToastId: string | undefined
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

  const domIndex = createMemo(() => ctx.getToastIndex(toast().id))
  const visibleIndex = createMemo(() => ctx.getToastVisibleIndex(toast().id))
  const offsetY = createMemo(() => ctx.getToastOffsetY(toast().id))

  function setResolvedDragOffset(nextDragOffset: { x: number; y: number }) {
    dragOffsetSnapshot = nextDragOffset
    setDragOffset(nextDragOffset)
  }

  onCleanup(() => {
    dragAbortController?.abort()
    dragAbortController = null
    if (lastToastId) {
      ctx.setToastElement(lastToastId, null)
    }
  })

  // Sync `inert` DOM property and attribute when toast is limited.
  createEffect(
    () => [el(), Boolean(toast().limited)] as const,
    ([node, limited]) => {
      if (!node) {
        return
      }
      node.inert = limited
      if (limited) {
        node.setAttribute('inert', '')
      } else {
        node.removeAttribute('inert')
      }
    },
  )

  // Handle removal after exit transition completes when `transitionStatus === 'ending'`.
  createEffect(
    () => [toast().id, toast().transitionStatus, el()] as const,
    ([id, status, node]) => {
      if (status !== 'ending') {
        return
      }

      if (!node || typeof node.getAnimations !== 'function') {
        ctx.removeToast(id)
        return
      }

      let canceled = false
      let rafId: number | undefined

      const checkAnimations = () => {
        if (canceled) {
          return
        }
        const animations = getFiniteAnimations(node)
        if (animations.length === 0) {
          ctx.removeToast(id)
          return
        }
        void Promise.allSettled(animations.map((a) => a.finished)).then(() => {
          if (!canceled) {
            ctx.removeToast(id)
          }
        })
      }

      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(() => {
          rafId = undefined
          checkAnimations()
        })
      } else {
        queueMicrotask(checkAnimations)
      }

      return () => {
        canceled = true
        if (rafId !== undefined && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(rafId)
        }
      }
    },
  )

  function recalculateHeight() {
    untrack(() => {
      const element = el()
      if (!element) {
        return
      }

      const previousHeight = element.style.height
      element.style.height = 'auto'
      const height = element.offsetHeight
      element.style.height = previousHeight

      const currentToast = toast()
      ctx.setToastElement(currentToast.id, element)

      if (currentToast.height === height && currentToast.transitionStatus !== 'starting') {
        return
      }

      ctx.updateToastInternal(currentToast.id, {
        height,
        transitionStatus: undefined,
      })
    })
  }

  // Initialize the toast on mount and reinitialize when it begins a new lifecycle.
  createEffect(
    () => [toast().id, toast().transitionStatus, el()] as const,
    ([id, status, node]) => {
      if (!node) {
        return
      }
      ctx.setToastElement(id, node)

      if (status !== 'starting' && lastToastId === id) {
        return
      }

      if (lastToastId !== undefined) {
        setCurrentSwipeDirection(undefined)
        setInitialTransform({ x: 0, y: 0, scale: 1 })
        setResolvedDragOffset({ x: 0, y: 0 })
      }

      lastToastId = id
      recalculateHeight()
    },
  )

  // Non-passive touchmove listener blocks native scrolling while dragging on iOS.
  createEffect(
    () => [swipeEnabled(), el()] as const,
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
    const dirs = untrack(swipeDirections)
    const dismissDirection =
      event.type === 'pointercancel' || cancelledSwipe
        ? undefined
        : getDismissDirection(dirs, deltaX, deltaY, SWIPE_THRESHOLD)

    if (dismissDirection) {
      setCurrentSwipeDirection(dismissDirection)
      ctx.closeToast(untrack(() => toast().id))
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
      ctx.pauseTimers()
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

    ctx.setHovering(true)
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

    const dirs = untrack(swipeDirections)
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

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      const node = untrack(el)
      const activeEl = node ? getActiveElement(node.ownerDocument) : null
      if (!node || !activeEl || !containsComposed(node, activeEl)) {
        return
      }

      ctx.closeToast(untrack(() => toast().id))
    }
  }

  const isHighPriority = () => toast().priority === 'high'

  const state = (): ToastRootState => ({
    transitionStatus: toast().transitionStatus,
    expanded: ctx.expanded(),
    limited: Boolean(toast().limited),
    type: toast().type,
    swiping: isSwiping(),
    swipeDirection: currentSwipeDirection(),
  })

  const renderState: ToastRootState = {
    get transitionStatus() {
      return toast().transitionStatus
    },
    get expanded() {
      return ctx.expanded()
    },
    get limited() {
      return Boolean(toast().limited)
    },
    get type() {
      return toast().type
    },
    get swiping() {
      return isSwiping()
    },
    get swipeDirection() {
      return currentSwipeDirection()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const offset = dragOffset()
    const init = initialTransform()
    const deltaX = offset.x - init.x
    const deltaY = offset.y - init.y
    const swipingNow = isSwiping()
    const currentToast = toast()

    const baseStyle: JSX.CSSProperties = {
      transition: swipingNow ? 'none' : undefined,
      transform: swipingNow
        ? `translateX(${offset.x}px) translateY(${offset.y}px) scale(${init.scale})`
        : undefined,
      [ToastRootCssVars.swipeMovementX]: `${deltaX}px`,
      [ToastRootCssVars.swipeMovementY]: `${deltaY}px`,
      [ToastRootCssVars.index]:
        currentToast.transitionStatus === 'ending' ? domIndex() : visibleIndex(),
      [ToastRootCssVars.offsetY]: `${offsetY()}px`,
      ...(currentToast.height ? { [ToastRootCssVars.height]: `${currentToast.height}px` } : {}),
    }

    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const cssParts = Object.entries(baseStyle)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => `${key}:${value}`)
      return `${cssParts.join(';')};${userStyle}`
    }

    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'toast',
    'swipeDirection',
    'render',
    'class',
    'style',
    'ref',
    'onPointerDown',
    'onPointerMove',
    'onPointerUp',
    'onPointerCancel',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToastRootState) => JSX.Element)(
          p as Record<string, unknown>,
          renderState,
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
    <ToastRootContext
      value={{
        toast,
        titleId,
        setTitleId,
        descriptionId,
        setDescriptionId,
        visibleIndex,
        expanded: ctx.expanded,
        recalculateHeight,
      }}
    >
      <Render
        role={isHighPriority() ? 'alertdialog' : 'dialog'}
        tabindex={0}
        aria-modal="false"
        aria-labelledby={titleId()}
        aria-describedby={descriptionId()}
        aria-hidden={isHighPriority() && !ctx.focused() ? 'true' : undefined}
        data-starting-style={toast().transitionStatus === 'starting' ? '' : undefined}
        data-ending-style={toast().transitionStatus === 'ending' ? '' : undefined}
        data-expanded={ctx.expanded() ? '' : undefined}
        data-limited={toast().limited ? '' : undefined}
        data-type={toast().type}
        data-swiping={isSwiping() ? '' : undefined}
        data-swipe-direction={currentSwipeDirection()}
        {...rest}
        ref={[props.ref, (node) => setEl(node as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
        onPointerMove={composeHandlers(props.onPointerMove, handlePointerMove)}
        onPointerUp={composeHandlers(props.onPointerUp, handleSwipeEnd)}
        onPointerCancel={composeHandlers(props.onPointerCancel, handleSwipeEnd)}
        onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
      />
    </ToastRootContext>
  )
}

export namespace ToastRoot {
  export type ToastObject<Data extends object = any> = ToastRootToastObject<Data>
  export type State = ToastRootState
  export type Props = ToastRootProps
}
