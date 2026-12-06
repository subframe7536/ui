import { onCleanup } from 'solid-js'

import { attachEventListener } from '../event-listener'
import { createTimeout } from '../timeout-manager'
import type { Side } from '../types'

import { containsComposed } from './dom'
import { isPointerInSafeArea } from './safe-polygon'
import type { Point } from './safe-polygon'

export interface SafePolygonOptions {
  origin?: Point | undefined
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

/**
 * Shared controller for hover open/close timers, safe-polygon mouse corridors, and optional
 * `pointer-events: none` outside masks (used by `NavigationMenu`).
 */
export function createHoverController(): HoverController {
  const openTimeout = createTimeout()
  const closeTimeout = createTimeout()

  let cleanupSafePolygon: (() => void) | undefined
  let blockedScopeEl: HTMLElement | null = null
  let blockedTriggerEl: HTMLElement | null = null
  let blockedFloatingEl: HTMLElement | null = null
  let releaseBlockedMoveListener: (() => void) | undefined

  function stopSafePolygon(): void {
    cleanupSafePolygon?.()
    cleanupSafePolygon = undefined
  }

  function restoreOutsidePointerEvents(): void {
    releaseBlockedMoveListener?.()
    releaseBlockedMoveListener = undefined
    if (blockedScopeEl) {
      blockedScopeEl.style.pointerEvents = ''
      blockedScopeEl = null
    }
    if (blockedTriggerEl) {
      blockedTriggerEl.style.pointerEvents = ''
      blockedTriggerEl = null
    }
    if (blockedFloatingEl) {
      blockedFloatingEl.style.pointerEvents = ''
      blockedFloatingEl = null
    }
  }

  function scheduleOpen(delayMs: number, callback: () => void): void {
    closeTimeout.clear()
    stopSafePolygon()
    if (delayMs <= 0) {
      openTimeout.clear()
      callback()
      return
    }
    openTimeout.start(delayMs, callback)
  }

  function cancelOpen(): void {
    openTimeout.clear()
  }

  function scheduleClose(delayMs: number, callback: () => void): void {
    openTimeout.clear()
    if (delayMs <= 0) {
      closeTimeout.clear()
      callback()
      return
    }
    closeTimeout.start(delayMs, callback)
  }

  function cancelClose(): void {
    closeTimeout.clear()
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
    cleanupSafePolygon = attachEventListener(doc, 'mousemove', (event) => {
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
    blockedScopeEl = scopeElement
    blockedTriggerEl = triggerElement
    blockedFloatingEl = floatingElement
    scopeElement.style.pointerEvents = 'none'
    triggerElement.style.pointerEvents = 'auto'
    floatingElement.style.pointerEvents = 'auto'

    const doc = scopeElement.ownerDocument
    releaseBlockedMoveListener = attachEventListener(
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
  }

  function clearAll(): void {
    openTimeout.clear()
    closeTimeout.clear()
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
