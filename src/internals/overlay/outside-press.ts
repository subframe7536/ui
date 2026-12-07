import { getEventTarget, isNode } from './dom'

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

type PendingPointer =
  | {
      readonly status: 'valid'
      readonly event: PointerEvent
      readonly startX: number
      readonly startY: number
      readonly timeoutId: ReturnType<typeof setTimeout>
    }
  | {
      readonly status: 'invalid'
      readonly timeoutId: ReturnType<typeof setTimeout>
    }

type OutsidePressGestureState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'pressed-inside' }
  | { readonly kind: 'awaiting-intentional-click' }
  | { readonly kind: 'suppressing-click'; readonly timeoutId: ReturnType<typeof setTimeout> }

type OutsidePressLifecycle = 'active' | 'disposed'

const IDLE_GESTURE: OutsidePressGestureState = { kind: 'idle' }

export interface OutsidePressHandlers {
  dispose: () => void
  pointerdown: (event: PointerEvent) => void
  pointermove: (event: PointerEvent) => void
  pointerup: (event: PointerEvent) => void
  pointercancel: (event: PointerEvent) => void
  click: (event: MouseEvent) => void
}

export function createOutsidePressHandlers(options: OutsidePressOptions): OutsidePressHandlers {
  const pendingPointers = new Map<number, PendingPointer>()
  let lifecycle: OutsidePressLifecycle = 'active'
  let gesture: OutsidePressGestureState = IDLE_GESTURE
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

  const transitionGesture = (next: OutsidePressGestureState): void => {
    if (gesture.kind === 'suppressing-click') {
      clearTimeout(gesture.timeoutId)
    }
    gesture = next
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
      if (lifecycle === 'disposed') {
        return
      }

      lifecycle = 'disposed'
      transitionGesture(IDLE_GESTURE)
      for (const pending of pendingPointers.values()) {
        clearTimeout(pending.timeoutId)
      }
      pendingPointers.clear()
    },
    pointerdown: (event) => {
      if (lifecycle === 'disposed') {
        return
      }

      const target = getEventTarget(event)
      if (!isNode(target)) {
        return
      }

      if (options.isInside(target)) {
        if (event.button === 0 && !event.ctrlKey) {
          transitionGesture({ kind: 'pressed-inside' })
        }
        return
      }

      transitionGesture(IDLE_GESTURE)
      lastPointerType = event.pointerType

      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || !options.isEnabled()) {
        return
      }

      if (resolvePressEvent(event.pointerType) === 'intentional') {
        transitionGesture({ kind: 'awaiting-intentional-click' })
        return
      }

      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') {
        options.onPress(event)
        return
      }

      clearPointer(event)
      const timeoutId = setTimeout(() => {
        if (pendingPointers.get(event.pointerId)?.timeoutId === timeoutId) {
          pendingPointers.delete(event.pointerId)
        }
      }, 1000)
      const pending: PendingPointer = event.defaultPrevented
        ? { status: 'invalid', timeoutId }
        : {
            status: 'valid',
            event,
            startX: event.clientX,
            startY: event.clientY,
            timeoutId,
          }
      pendingPointers.set(event.pointerId, pending)
      if (pendingPointers.size > 1) {
        for (const [id, entry] of pendingPointers.entries()) {
          if (entry.status === 'valid') {
            pendingPointers.set(id, { status: 'invalid', timeoutId: entry.timeoutId })
          }
        }
      }
    },
    pointermove: (event) => {
      if (lifecycle === 'disposed') {
        return
      }

      const pending = pendingPointers.get(event.pointerId)
      if (
        pending?.status === 'valid' &&
        (Math.abs(event.clientX - pending.startX) > 5 ||
          Math.abs(event.clientY - pending.startY) > 5)
      ) {
        pendingPointers.set(event.pointerId, {
          status: 'invalid',
          timeoutId: pending.timeoutId,
        })
      }
    },
    pointerup: (event) => {
      if (lifecycle === 'disposed') {
        return
      }

      const target = getEventTarget(event)
      if (gesture.kind === 'pressed-inside') {
        if (isNode(target) && !options.isInside(target)) {
          const timeoutId = setTimeout(() => {
            if (gesture.kind === 'suppressing-click' && gesture.timeoutId === timeoutId) {
              gesture = IDLE_GESTURE
            }
          }, 0)
          transitionGesture({ kind: 'suppressing-click', timeoutId })
        } else {
          transitionGesture(IDLE_GESTURE)
        }
      }

      const pending = clearPointer(event)
      if (
        pending?.status === 'valid' &&
        pendingPointers.size === 0 &&
        resolvePressEvent(event.pointerType) === 'sloppy' &&
        options.isEnabled()
      ) {
        options.onPress(pending.event)
      }
    },
    pointercancel: (event) => {
      if (lifecycle === 'disposed') {
        return
      }

      transitionGesture(IDLE_GESTURE)
      clearPointer(event)
    },
    click: (event) => {
      if (lifecycle === 'disposed' || resolvePressEvent(lastPointerType) !== 'intentional') {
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

      if (gesture.kind === 'suppressing-click') {
        transitionGesture(IDLE_GESTURE)
        return
      }

      if (event.detail !== 0 && gesture.kind !== 'awaiting-intentional-click') {
        return
      }

      transitionGesture(IDLE_GESTURE)
      options.onPress(event)
    },
  }
}
