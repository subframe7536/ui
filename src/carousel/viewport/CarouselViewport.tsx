import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import { createTimeout } from '../../internals/timeout-manager'
import type { BaseUIComponentProps, Orientation } from '../../internals/types'
import { useCarouselRootContext } from '../root/CarouselRootContext'
import type { CarouselAlign, CarouselScrollOptions } from '../root/CarouselRootContext'

const SCROLL_END_FALLBACK_MS = 150
const DRAG_THRESHOLD_PX = 4
const SCROLL_TOLERANCE_PX = 1

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function getTargetScrollOffset(
  viewport: HTMLElement,
  slide: HTMLElement,
  orientation: Orientation,
  align: CarouselAlign,
  isRtl: boolean,
): number {
  const vpRect = viewport.getBoundingClientRect()
  const slideRect = slide.getBoundingClientRect()

  if (orientation === 'horizontal') {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
    if (isRtl) {
      const slideStartFromRight = vpRect.right - slideRect.right + Math.abs(viewport.scrollLeft)
      let offset = slideStartFromRight
      if (align === 'center') {
        offset = slideStartFromRight - (vpRect.width - slideRect.width) / 2
      } else if (align === 'end') {
        offset = slideStartFromRight - (vpRect.width - slideRect.width)
      }
      return -clamp(offset, 0, maxScroll)
    }

    const slideStart = slideRect.left - vpRect.left + viewport.scrollLeft
    let offset = slideStart
    if (align === 'center') {
      offset = slideStart - (vpRect.width - slideRect.width) / 2
    } else if (align === 'end') {
      offset = slideStart - (vpRect.width - slideRect.width)
    }
    return clamp(offset, 0, maxScroll)
  }

  const maxScroll = Math.max(0, viewport.scrollHeight - viewport.clientHeight)
  const slideStart = slideRect.top - vpRect.top + viewport.scrollTop
  let offset = slideStart
  if (align === 'center') {
    offset = slideStart - (vpRect.height - slideRect.height) / 2
  } else if (align === 'end') {
    offset = slideStart - (vpRect.height - slideRect.height)
  }
  return clamp(offset, 0, maxScroll)
}

function getSlideAnchorDistance(
  vpRect: DOMRect,
  slideRect: DOMRect,
  orientation: Orientation,
  align: CarouselAlign,
  isRtl: boolean,
): number {
  if (orientation === 'horizontal') {
    if (align === 'center') {
      const vpCenter = vpRect.left + vpRect.width / 2
      const slideCenter = slideRect.left + slideRect.width / 2
      return Math.abs(slideCenter - vpCenter)
    }
    if (align === 'end') {
      return isRtl
        ? Math.abs(slideRect.left - vpRect.left)
        : Math.abs(slideRect.right - vpRect.right)
    }
    return isRtl ? Math.abs(slideRect.right - vpRect.right) : Math.abs(slideRect.left - vpRect.left)
  }

  if (align === 'center') {
    const vpCenter = vpRect.top + vpRect.height / 2
    const slideCenter = slideRect.top + slideRect.height / 2
    return Math.abs(slideCenter - vpCenter)
  }
  if (align === 'end') {
    return Math.abs(slideRect.bottom - vpRect.bottom)
  }
  return Math.abs(slideRect.top - vpRect.top)
}

export interface CarouselViewportState extends Record<string, unknown> {
  /**
   * The layout and scrolling orientation of the carousel.
   */
  orientation: Orientation
  /**
   * Whether the user is currently dragging the carousel viewport.
   */
  dragging: boolean
  /**
   * Whether the carousel can scroll to a previous slide.
   */
  canScrollPrev: boolean
  /**
   * Whether the carousel can scroll to a next slide.
   */
  canScrollNext: boolean
  /**
   * The normalized scroll progress between `0` and `1`.
   */
  progress: number
}

export interface CarouselViewportProps extends BaseUIComponentProps<'div', CarouselViewportState> {}

/**
 * The scrollable viewport container that applies CSS Scroll Snap and tracks scroll progress,
 * slide visibility, RTL scroll offsets, and optional pointer-drag scrolling.
 * Renders a `<div>` element.
 */
export function CarouselViewport(props: CarouselViewportProps): JSX.Element {
  const root = useCarouselRootContext()
  const direction = useDirection()

  const [viewportEl, setViewportEl] = createSignal<HTMLDivElement | null>(null)
  let currentViewport: HTMLDivElement | null = null

  const scrollEndTimeout = createTimeout()
  let isProgrammaticScroll = false
  let pendingDragReason = false
  let suppressNextClick = false

  let activePointerId: number | null = null
  let dragStartPos = 0
  let dragStartScroll = 0
  let hasMovedBeyondThreshold = false
  let cleanupDragListeners: (() => void) | undefined

  function findClosestSlideIndex(viewport: HTMLDivElement): number | null {
    const slides = untrack(root.slides)
    if (slides.length === 0) {
      return null
    }
    const vpRect = viewport.getBoundingClientRect()
    if (vpRect.width === 0 && vpRect.height === 0) {
      return null
    }

    const orientation = untrack(root.orientation)
    const align = untrack(root.align)
    const isRtl = orientation === 'horizontal' && untrack(direction) === 'rtl'

    let closestIndex = -1
    let minDistance = Number.POSITIVE_INFINITY

    for (let i = 0; i < slides.length; i += 1) {
      const el = untrack(slides[i]!.element)
      if (!el) {
        continue
      }
      const rect = el.getBoundingClientRect()
      const dist = getSlideAnchorDistance(vpRect, rect, orientation, align, isRtl)
      if (dist < minDistance) {
        minDistance = dist
        closestIndex = i
      }
    }

    return closestIndex >= 0 ? closestIndex : null
  }

  function updateMetrics(viewport: HTMLDivElement | null = currentViewport): void {
    if (!viewport) {
      return
    }

    const orientation = untrack(root.orientation)
    const isHorizontal = orientation === 'horizontal'
    const isRtl = isHorizontal && untrack(direction) === 'rtl'
    const viewportSize = isHorizontal ? viewport.clientWidth : viewport.clientHeight
    const scrollSize = isHorizontal ? viewport.scrollWidth : viewport.scrollHeight
    const maxScroll = Math.max(0, scrollSize - viewportSize)

    if (maxScroll > 0) {
      const rawOffset = isHorizontal
        ? isRtl
          ? Math.abs(viewport.scrollLeft)
          : viewport.scrollLeft
        : viewport.scrollTop
      const scrollFromStart = clamp(rawOffset, 0, maxScroll)
      root.setScrollMetrics({
        progress: clamp(scrollFromStart / maxScroll, 0, 1),
        canScrollPrev: scrollFromStart > SCROLL_TOLERANCE_PX,
        canScrollNext: scrollFromStart < maxScroll - SCROLL_TOLERANCE_PX,
      })
    }

    const vpRect = viewport.getBoundingClientRect()
    if (vpRect.width > 0 || vpRect.height > 0) {
      const slides = untrack(root.slides)
      const visible = new Set<number>()
      for (let i = 0; i < slides.length; i += 1) {
        const el = untrack(slides[i]!.element)
        if (!el) {
          continue
        }
        const rect = el.getBoundingClientRect()
        const overlaps = isHorizontal
          ? rect.right > vpRect.left + SCROLL_TOLERANCE_PX &&
            rect.left < vpRect.right - SCROLL_TOLERANCE_PX
          : rect.bottom > vpRect.top + SCROLL_TOLERANCE_PX &&
            rect.top < vpRect.bottom - SCROLL_TOLERANCE_PX
        if (overlaps) {
          visible.add(i)
        }
      }
      root.setInViewIndices(visible)
    }
  }

  function scrollToSlide(targetIndex: number, options?: CarouselScrollOptions): void {
    const viewport = currentViewport
    if (!viewport) {
      return
    }
    const slides = untrack(root.slides)
    const slideEl = slides[targetIndex] ? untrack(slides[targetIndex]!.element) : undefined
    if (!slideEl) {
      return
    }

    const orientation = untrack(root.orientation)
    const align = untrack(root.align)
    const isRtl = orientation === 'horizontal' && untrack(direction) === 'rtl'
    const offset = getTargetScrollOffset(viewport, slideEl, orientation, align, isRtl)
    const instant = Boolean(options?.instant) || untrack(root.prefersReducedMotion)

    isProgrammaticScroll = true
    scrollEndTimeout.start(SCROLL_END_FALLBACK_MS, () => {
      isProgrammaticScroll = false
      updateMetrics(viewport)
    })

    if (typeof viewport.scrollTo === 'function') {
      viewport.scrollTo({
        [orientation === 'horizontal' ? 'left' : 'top']: offset,
        behavior: instant ? 'instant' : 'smooth',
      })
    } else if (orientation === 'horizontal') {
      viewport.scrollLeft = offset
    } else {
      viewport.scrollTop = offset
    }

    updateMetrics(viewport)
  }

  function handleScrollSettled(event?: Event): void {
    const viewport = currentViewport
    if (!viewport) {
      return
    }

    updateMetrics(viewport)

    if (isProgrammaticScroll) {
      isProgrammaticScroll = false
      return
    }

    const closestIndex = findClosestSlideIndex(viewport)
    const reason = pendingDragReason ? 'pointer' : 'scroll'
    pendingDragReason = false

    if (closestIndex !== null && closestIndex !== untrack(root.index)) {
      root.syncIndexFromScroll(closestIndex, reason, event)
    }
  }

  function handleScroll(event: Event): void {
    updateMetrics()
    scrollEndTimeout.start(SCROLL_END_FALLBACK_MS, () => {
      handleScrollSettled(event)
    })
  }

  function stopDrag(event?: PointerEvent): void {
    cleanupDragListeners?.()
    cleanupDragListeners = undefined

    const viewport = currentViewport
    if (viewport && activePointerId !== null) {
      try {
        if (viewport.hasPointerCapture?.(activePointerId)) {
          viewport.releasePointerCapture(activePointerId)
        }
      } catch {
        // Ignore release errors when pointer was already released
      }
    }

    const wasDragging = hasMovedBeyondThreshold
    activePointerId = null
    hasMovedBeyondThreshold = false
    root.setDragging(false)

    if (wasDragging && viewport) {
      suppressNextClick = true
      pendingDragReason = true
      const closestIndex = findClosestSlideIndex(viewport)
      if (closestIndex !== null && closestIndex !== untrack(root.index)) {
        const accepted = root.syncIndexFromScroll(closestIndex, 'pointer', event)
        if (accepted) {
          scrollToSlide(closestIndex)
        }
      } else {
        scrollToSlide(untrack(root.index))
      }
      pendingDragReason = false
    }
  }

  function handlePointerDown(event: PointerEvent): void {
    if (!root.drag() || event.button !== 0 || event.pointerType === 'touch') {
      return
    }
    const viewport = currentViewport
    if (!viewport) {
      return
    }

    const isHorizontal = root.orientation() === 'horizontal'
    activePointerId = event.pointerId
    dragStartPos = isHorizontal ? event.clientX : event.clientY
    dragStartScroll = isHorizontal ? viewport.scrollLeft : viewport.scrollTop
    hasMovedBeyondThreshold = false
    suppressNextClick = false

    const win = viewport.ownerDocument.defaultView
    if (!win) {
      return
    }

    const onPointerMove = (moveEvent: PointerEvent): void => {
      if (moveEvent.pointerId !== activePointerId) {
        return
      }
      const currentPos = isHorizontal ? moveEvent.clientX : moveEvent.clientY
      const delta = currentPos - dragStartPos
      if (!hasMovedBeyondThreshold && Math.abs(delta) >= DRAG_THRESHOLD_PX) {
        hasMovedBeyondThreshold = true
        root.setDragging(true)
        try {
          viewport.setPointerCapture?.(moveEvent.pointerId)
        } catch {
          // Ignore environments without pointer capture support
        }
      }
      if (hasMovedBeyondThreshold) {
        moveEvent.preventDefault()
        if (isHorizontal) {
          viewport.scrollLeft = dragStartScroll - delta
        } else {
          viewport.scrollTop = dragStartScroll - delta
        }
        updateMetrics(viewport)
      }
    }

    const onPointerUp = (upEvent: PointerEvent): void => {
      if (upEvent.pointerId !== activePointerId) {
        return
      }
      stopDrag(upEvent)
    }

    win.addEventListener('pointermove', onPointerMove)
    win.addEventListener('pointerup', onPointerUp)
    win.addEventListener('pointercancel', onPointerUp)

    cleanupDragListeners = () => {
      win.removeEventListener('pointermove', onPointerMove)
      win.removeEventListener('pointerup', onPointerUp)
      win.removeEventListener('pointercancel', onPointerUp)
    }
  }

  function handleClickCapture(event: MouseEvent): void {
    if (suppressNextClick) {
      suppressNextClick = false
      event.preventDefault()
      event.stopPropagation()
    }
  }

  root.registerScrollToSlide(scrollToSlide)
  onCleanup(() => {
    cleanupDragListeners?.()
    cleanupDragListeners = undefined
    root.registerScrollToSlide(undefined)
  })

  function handleNativeScrollEnd(event: Event): void {
    scrollEndTimeout.clear()
    handleScrollSettled(event)
  }

  // Observe viewport size and scrollend events
  createEffect(
    () => viewportEl(),
    (el) => {
      if (!el) {
        return
      }

      el.addEventListener('scrollend', handleNativeScrollEnd)

      let observer: ResizeObserver | undefined
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(() => {
          updateMetrics(el)
        })
        observer.observe(el)
      }

      updateMetrics(el)

      return () => {
        el.removeEventListener('scrollend', handleNativeScrollEnd)
        observer?.disconnect()
      }
    },
  )

  // Re-measure when slides, orientation, or direction change
  createEffect(
    () => ({
      el: viewportEl(),
      slidesCount: root.count(),
      orientation: root.orientation(),
      dir: direction(),
    }),
    ({ el }) => {
      updateMetrics(el)
    },
  )

  const state: CarouselViewportState = {
    get orientation() {
      return root.orientation()
    },
    get dragging() {
      return root.dragging()
    },
    get canScrollPrev() {
      return root.canScrollPrev()
    },
    get canScrollNext() {
      return root.canScrollNext()
    },
    get progress() {
      return root.progress()
    },
  }

  const baseStyle = (): JSX.CSSProperties => {
    const isHorizontal = root.orientation() === 'horizontal'
    const isDragging = root.dragging()
    return {
      'overflow-x': isHorizontal ? 'auto' : 'hidden',
      'overflow-y': isHorizontal ? 'hidden' : 'auto',
      'scroll-snap-type': isDragging ? 'none' : isHorizontal ? 'x mandatory' : 'y mandatory',
      ...(isDragging ? { 'user-select': 'none' } : {}),
    }
  }

  const rest = omit(props, 'ref', 'onScroll', 'onPointerDown', 'onClick')

  return (
    <Render
      defaultTag="div"
      state={state}
      baseStyle={baseStyle()}
      data-orientation={root.orientation()}
      data-dragging={root.dragging() ? '' : undefined}
      data-can-scroll-prev={root.canScrollPrev() ? '' : undefined}
      data-can-scroll-next={root.canScrollNext() ? '' : undefined}
      ref={[
        props.ref,
        (el: HTMLDivElement) => {
          currentViewport = el
          setViewportEl(el)
        },
      ]}
      onScroll={composeHandlers(props.onScroll, handleScroll)}
      onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
      onClick={composeHandlers(props.onClick, handleClickCapture)}
      {...rest}
    />
  )
}

export namespace CarouselViewport {
  export type State = CarouselViewportState
  export type Props = CarouselViewportProps
}
