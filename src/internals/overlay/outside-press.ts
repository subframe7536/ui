import { isNode } from './dom'

export type OutsidePressMode =
  | 'sloppy'
  | 'intentional'
  | {
      mouse: 'sloppy' | 'intentional'
      touch: 'sloppy' | 'intentional'
    }

export interface OutsidePressOptions {
  isInside: (target: Node) => boolean
  isEnabled: () => boolean
  onPress: (event: PointerEvent | MouseEvent) => void
  pressEvent?: OutsidePressMode | (() => OutsidePressMode)
}

interface PendingPointer {
  event: PointerEvent
  startX: number
  startY: number
  timeoutId: ReturnType<typeof setTimeout>
  valid: boolean
}

export interface OutsidePressHandlers {
  dispose: () => void
  pointerdown: (event: PointerEvent) => void
  pointermove: (event: PointerEvent) => void
  pointerup: (event: PointerEvent) => void
  pointercancel: (event: PointerEvent) => void
  click: (event: MouseEvent) => void
}

function getEventTarget(event: Event): EventTarget | null {
  if (typeof event.composedPath === 'function') {
    const path = event.composedPath()
    if (path.length > 0) {
      return path[0] ?? event.target
    }
  }
  return event.target
}

export function createOutsidePressHandlers(options: OutsidePressOptions): OutsidePressHandlers {
  const pendingPointers = new Map<number, PendingPointer>()
  let disposed = false
  let pressStartedInside = false
  let sawPressWhileOpen = false
  let suppressNextOutsideClick = false
  let suppressTimeoutId: ReturnType<typeof setTimeout> | undefined
  let lastPointerType = ''

  const resolvePressEvent = (pointerType: string): 'sloppy' | 'intentional' => {
    const mode =
      typeof options.pressEvent === 'function'
        ? options.pressEvent()
        : (options.pressEvent ?? 'sloppy')
    if (typeof mode === 'string') {
      return mode
    }
    return pointerType === 'touch' ? mode.touch : mode.mouse
  }

  const clearSuppressTimeout = () => {
    if (suppressTimeoutId !== undefined) {
      clearTimeout(suppressTimeoutId)
      suppressTimeoutId = undefined
    }
  }

  const clearPointer = (event: PointerEvent): PendingPointer | undefined => {
    const pending = pendingPointers.get(event.pointerId)
    pendingPointers.delete(event.pointerId)
    if (pending) {
      clearTimeout(pending.timeoutId)
    }
    return pending
  }

  return {
    dispose: () => {
      if (disposed) {
        return
      }

      disposed = true
      clearSuppressTimeout()
      for (const pending of pendingPointers.values()) {
        clearTimeout(pending.timeoutId)
      }
      pendingPointers.clear()
    },
    pointerdown: (event) => {
      if (disposed) {
        return
      }

      const target = getEventTarget(event)
      if (!isNode(target)) {
        return
      }

      if (options.isInside(target)) {
        if (event.button === 0 && !event.ctrlKey) {
          pressStartedInside = true
          sawPressWhileOpen = false
          suppressNextOutsideClick = false
          clearSuppressTimeout()
        }
        return
      }

      pressStartedInside = false
      suppressNextOutsideClick = false
      clearSuppressTimeout()
      lastPointerType = event.pointerType

      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || !options.isEnabled()) {
        return
      }

      if (resolvePressEvent(event.pointerType) === 'intentional') {
        sawPressWhileOpen = true
        return
      }

      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') {
        options.onPress(event)
        return
      }

      clearPointer(event)
      const pending: PendingPointer = {
        event,
        startX: event.clientX,
        startY: event.clientY,
        timeoutId: setTimeout(() => {
          if (pendingPointers.get(event.pointerId) === pending) {
            pendingPointers.delete(event.pointerId)
          }
        }, 1000),
        valid: !event.defaultPrevented,
      }
      pendingPointers.set(event.pointerId, pending)
      if (pendingPointers.size > 1) {
        for (const p of pendingPointers.values()) {
          p.valid = false
        }
      }
    },
    pointermove: (event) => {
      if (disposed) {
        return
      }

      const pending = pendingPointers.get(event.pointerId)
      if (
        pending &&
        (Math.abs(event.clientX - pending.startX) > 5 ||
          Math.abs(event.clientY - pending.startY) > 5)
      ) {
        pending.valid = false
      }
    },
    pointerup: (event) => {
      if (disposed) {
        return
      }

      const target = getEventTarget(event)
      if (pressStartedInside) {
        pressStartedInside = false
        if (isNode(target) && !options.isInside(target)) {
          suppressNextOutsideClick = true
          clearSuppressTimeout()
          suppressTimeoutId = setTimeout(() => {
            suppressTimeoutId = undefined
            suppressNextOutsideClick = false
          }, 0)
        }
      }

      const pending = clearPointer(event)
      if (
        pending?.valid &&
        pendingPointers.size === 0 &&
        resolvePressEvent(event.pointerType) === 'sloppy' &&
        options.isEnabled()
      ) {
        options.onPress(pending.event)
      }
    },
    pointercancel: (event) => {
      if (disposed) {
        return
      }

      pressStartedInside = false
      sawPressWhileOpen = false
      suppressNextOutsideClick = false
      clearSuppressTimeout()
      clearPointer(event)
    },
    click: (event) => {
      if (disposed || resolvePressEvent(lastPointerType) !== 'intentional') {
        return
      }

      const target = getEventTarget(event)
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        !isNode(target) ||
        options.isInside(target) ||
        !options.isEnabled()
      ) {
        return
      }

      if (suppressNextOutsideClick) {
        clearSuppressTimeout()
        suppressNextOutsideClick = false
        return
      }

      if (event.detail !== 0 && !sawPressWhileOpen) {
        return
      }

      sawPressWhileOpen = false
      options.onPress(event)
    },
  }
}
