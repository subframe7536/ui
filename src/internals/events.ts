import type { JSX } from '@solidjs/web'

import type { BaseUIEvent, MaybeBaseUIEvent } from './types'
import { callHandler } from './utils'

/**
 * Attaches `preventBaseUIHandler()` and `baseUIHandlerPrevented` to a DOM event
 * in-place if not already present.
 */
export function ensureBaseUIEvent<E extends Event>(event: E): BaseUIEvent<E> {
  const candidate = event as MaybeBaseUIEvent<E>
  if (typeof candidate.preventBaseUIHandler !== 'function') {
    let prevented = false
    Object.defineProperties(candidate, {
      preventBaseUIHandler: {
        configurable: true,
        value() {
          prevented = true
        },
      },
      baseUIHandlerPrevented: {
        configurable: true,
        get() {
          return prevented
        },
      },
    })
  }
  return candidate as BaseUIEvent<E>
}

/**
 * Invokes a user-supplied event handler before an internal handler in-place.
 * If the user handler calls `event.preventBaseUIHandler()`, the internal handler is skipped.
 */
export function invokeHandlers<TElement, E extends Event>(
  event: E & { currentTarget: TElement; target: Element },
  userHandler:
    | JSX.EventHandlerUnion<TElement, BaseUIEvent<E>>
    | JSX.EventHandlerUnion<TElement, E>
    | undefined,
  internalHandler: (event: BaseUIEvent<E> & { currentTarget: TElement; target: Element }) => void,
): void {
  if (!userHandler) {
    const baseEvent = ensureBaseUIEvent(event) as BaseUIEvent<E> & {
      currentTarget: TElement
      target: Element
    }
    if (!baseEvent.baseUIHandlerPrevented) {
      internalHandler(baseEvent)
    }
    return
  }
  const baseEvent = ensureBaseUIEvent(event) as BaseUIEvent<E> & {
    currentTarget: TElement
    target: Element
  }
  callHandler(baseEvent, userHandler)
  if (!baseEvent.baseUIHandlerPrevented) {
    internalHandler(baseEvent)
  }
}

/**
 * Chains a user-supplied event handler before an internal handler.
 * If the user handler invokes `event.preventBaseUIHandler()`, the internal handler is skipped.
 */
export function composeHandlers<TElement, E extends Event>(
  userHandler:
    | JSX.EventHandlerUnion<TElement, BaseUIEvent<E>>
    | JSX.EventHandlerUnion<TElement, E>
    | undefined,
  internalHandler: (event: BaseUIEvent<E> & { currentTarget: TElement; target: Element }) => void,
): JSX.EventHandler<TElement, E> {
  if (!userHandler) {
    return (event) => {
      invokeHandlers(event, undefined, internalHandler)
    }
  }
  return (event) => {
    invokeHandlers(event, userHandler, internalHandler)
  }
}
