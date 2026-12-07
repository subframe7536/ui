import { onCleanup } from 'solid-js'

import { attachEventListener } from '../event-listener'
import { createTimeout } from '../timeout-manager'
import type { Side } from '../types'

import { containsComposed } from './dom'
import { isPointerInSafeArea } from './safe-polygon'
import type { Point } from './safe-polygon'

export interface SafePolygonOptions {
  origin?: Point | undefined
  eventType?: 'mousemove' | 'pointermove'
  isActive: () => boolean
  getAnchor: () => HTMLElement | undefined
  getFloating: () => HTMLElement | undefined
  getSide: () => Side
  isInsideTarget?: (target: Node | null, anchor: HTMLElement, floating: HTMLElement) => boolean
  onEnterInside?: () => void
  onExitSafeArea: (event: MouseEvent) => void
}

export interface OutsidePointerMaskOptions {
  scopeElement: HTMLElement
  triggerElement: HTMLElement
  floatingElement: HTMLElement
  safeSide?: Side
  originPointer?: Point
}

export interface HoverController {
  scheduleOpen: (delayMs: number, callback: () => void) => void
  cancelOpen: () => void
  scheduleClose: (delayMs: number, callback: () => void) => void
  cancelClose: () => void
  startSafePolygon: (options: SafePolygonOptions) => void
  stopSafePolygon: () => void
  blockOutsidePointerEvents: (options: OutsidePointerMaskOptions) => void
  restoreOutsidePointerEvents: () => void
  clearAll: () => void
}

type HoverTimerState = 'idle' | 'opening' | 'closing'

type SafePolygonState =
  | { readonly status: 'idle' }
  | { readonly status: 'tracking'; readonly release: () => void }

type OutsideMaskState =
  | { readonly status: 'inactive' }
  | {
      readonly status: 'active'
      readonly scopeElement: HTMLElement
      readonly triggerElement: HTMLElement
      readonly floatingElement: HTMLElement
      readonly release: () => void
    }

const IDLE_SAFE_POLYGON: SafePolygonState = { status: 'idle' }
const INACTIVE_OUTSIDE_MASK: OutsideMaskState = { status: 'inactive' }

/**
 * Shared controller for hover open/close timers, safe-polygon mouse corridors, and optional
 * `pointer-events: none` outside masks (used by `NavigationMenu`).
 */
export function createHoverController(): HoverController {
  const timer = createTimeout()

  let timerState: HoverTimerState = 'idle'
  let safePolygonState: SafePolygonState = IDLE_SAFE_POLYGON
  let outsideMaskState: OutsideMaskState = INACTIVE_OUTSIDE_MASK

  function clearTimer(): void {
    timer.clear()
    timerState = 'idle'
  }

  function stopSafePolygon(): void {
    if (safePolygonState.status === 'tracking') {
      const { release } = safePolygonState
      safePolygonState = IDLE_SAFE_POLYGON
      release()
    }
  }

  function restoreOutsidePointerEvents(): void {
    if (outsideMaskState.status === 'active') {
      const { release, scopeElement, triggerElement, floatingElement } = outsideMaskState
      outsideMaskState = INACTIVE_OUTSIDE_MASK
      release()
      scopeElement.style.pointerEvents = ''
      triggerElement.style.pointerEvents = ''
      floatingElement.style.pointerEvents = ''
    }
  }

  function scheduleOpen(delayMs: number, callback: () => void): void {
    clearTimer()
    stopSafePolygon()
    if (delayMs <= 0) {
      callback()
      return
    }
    timerState = 'opening'
    timer.start(delayMs, () => {
      timerState = 'idle'
      callback()
    })
  }

  function cancelOpen(): void {
    if (timerState === 'opening') {
      clearTimer()
    }
  }

  function scheduleClose(delayMs: number, callback: () => void): void {
    clearTimer()
    if (delayMs <= 0) {
      callback()
      return
    }
    timerState = 'closing'
    timer.start(delayMs, () => {
      timerState = 'idle'
      callback()
    })
  }

  function cancelClose(): void {
    if (timerState === 'closing') {
      clearTimer()
    }
    stopSafePolygon()
  }

  function startSafePolygon(options: SafePolygonOptions): void {
    stopSafePolygon()
    const anchor = options.getAnchor()
    const floating = options.getFloating()
    if (!anchor || !floating) {
      return
    }

    const doc = anchor.ownerDocument
    const eventType = options.eventType ?? 'mousemove'
    const release = attachEventListener(doc, eventType, (event) => {
      if (!options.isActive()) {
        stopSafePolygon()
        return
      }
      const currentAnchor = options.getAnchor()
      const currentFloating = options.getFloating()
      if (!currentAnchor || !currentFloating) {
        stopSafePolygon()
        return
      }

      const target = event.target as Node | null
      const inside = options.isInsideTarget
        ? options.isInsideTarget(target, currentAnchor, currentFloating)
        : Boolean(
            target &&
            (containsComposed(currentAnchor, target) || containsComposed(currentFloating, target)),
          )

      if (inside) {
        stopSafePolygon()
        options.onEnterInside?.()
        return
      }

      if (
        isPointerInSafeArea(
          event,
          options.getSide(),
          currentAnchor,
          currentFloating,
          options.origin,
        )
      ) {
        return
      }

      stopSafePolygon()
      options.onExitSafeArea(event)
    })

    safePolygonState = { status: 'tracking', release }
  }

  function blockOutsidePointerEvents(options: OutsidePointerMaskOptions): void {
    restoreOutsidePointerEvents()
    const {
      scopeElement,
      triggerElement,
      floatingElement,
      safeSide = 'bottom',
      originPointer,
    } = options
    scopeElement.style.pointerEvents = 'none'
    triggerElement.style.pointerEvents = 'auto'
    floatingElement.style.pointerEvents = 'auto'

    const doc = scopeElement.ownerDocument
    const release = attachEventListener(
      doc,
      'mousemove',
      (event) => {
        const target = event.target as Node | null
        if (target && containsComposed(floatingElement, target)) {
          restoreOutsidePointerEvents()
          return
        }
        const triggerRect = triggerElement.getBoundingClientRect()
        const inTrigger =
          triggerRect.width > 0 &&
          triggerRect.height > 0 &&
          event.clientX >= triggerRect.left &&
          event.clientX <= triggerRect.right &&
          event.clientY >= triggerRect.top &&
          event.clientY <= triggerRect.bottom
        if (inTrigger) {
          return
        }
        const floatingRect = floatingElement.getBoundingClientRect()
        if (floatingRect.width <= 0 && floatingRect.height <= 0) {
          restoreOutsidePointerEvents()
          return
        }
        if (
          !isPointerInSafeArea(event, safeSide, triggerElement, floatingElement, originPointer, 2)
        ) {
          restoreOutsidePointerEvents()
        }
      },
      true,
    )

    outsideMaskState = {
      status: 'active',
      scopeElement,
      triggerElement,
      floatingElement,
      release,
    }
  }

  function clearAll(): void {
    clearTimer()
    stopSafePolygon()
    restoreOutsidePointerEvents()
  }

  onCleanup(clearAll)

  return {
    scheduleOpen,
    cancelOpen,
    scheduleClose,
    cancelClose,
    startSafePolygon,
    stopSafePolygon,
    blockOutsidePointerEvents,
    restoreOutsidePointerEvents,
    clearAll,
  }
}
