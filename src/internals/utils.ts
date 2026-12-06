import type { Accessor } from 'solid-js'
import { createMemo, createUniqueId } from 'solid-js'

export const EMPTY_STATE: Record<string, never> = Object.freeze({})

export function createId(
  deterministicId?: () => string | boolean | null | undefined,
  prefix: string | (() => string) = 'subf-ui',
): Accessor<string> {
  const uniqueId = createUniqueId()
  if (!deterministicId && typeof prefix === 'string') {
    const fixedId = `${prefix}-${uniqueId}`
    return () => fixedId
  }

  return createMemo(() => {
    const id = deterministicId?.()
    if (typeof id === 'string' && id) {
      return id
    }
    const resolvedPrefix = typeof prefix === 'function' ? prefix() : prefix
    return `${resolvedPrefix}-${uniqueId}`
  })
}

export interface HandlerCallResult<R = unknown> {
  defaultPrevented: boolean
  result: R | undefined
}

export function callHandler<E extends Event = Event, R = unknown>(
  event: E,
  handler: unknown,
): HandlerCallResult<R> {
  let result: R | undefined

  if (handler) {
    if (typeof handler === 'function') {
      result = (handler as (event: E) => R)(event)
    } else if (Array.isArray(handler) && typeof handler[0] === 'function') {
      result = (handler[0] as (data: unknown, event: E) => R)(handler[1], event)
    }
  }

  return {
    defaultPrevented: event?.defaultPrevented ?? false,
    result,
  }
}

/**
 * Projects a reactive state accessor onto a plain getter-backed object with
 * fixed enumerable keys (no Proxy overhead).
 */
export function createGetterState<T extends object>(
  source: () => T,
  keys: ReadonlyArray<keyof T>,
): T {
  const obj = {} as T
  for (const key of keys) {
    Object.defineProperty(obj, key, {
      enumerable: true,
      configurable: true,
      get() {
        return source()[key]
      },
    })
  }
  return obj
}
