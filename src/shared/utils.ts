import { isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import type { Accessor, merge as solidMerge } from 'solid-js'
import {
  $PROXY,
  children as resolveChildren,
  createMemo,
  createRenderEffect,
  createUniqueId,
  getOwner,
  runWithOwner,
} from 'solid-js'

export function createId(
  deterministicId?: () => string | null | undefined,
  prefix: string | (() => string) = 'subf-ui',
): Accessor<string> {
  const uniqueId = createUniqueId()
  if (!deterministicId && typeof prefix === 'string') {
    const fixedId = `${prefix}-${uniqueId}`
    return () => fixedId
  }

  return createMemo(() => {
    const id = deterministicId?.()
    if (id) {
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

export function isAndroidUserAgent(): boolean {
  return /android/i.test(globalThis.navigator?.userAgent ?? '')
}

export function toIdSegment(value: string): string {
  return value.replaceAll(
    /[^a-zA-Z0-9-]/g,
    (char) => `_${(char.codePointAt(0) ?? 0).toString(16)}_`,
  )
}

export function resolvePropsChildren(props: {
  children?: JSX.Element
}): ReturnType<typeof resolveChildren> {
  const resolved = resolveChildren(() => props.children)
  const owner = getOwner()
  let pinned = false
  const pin = (): void => {
    if (!pinned && !isServer && owner) {
      pinned = true
      runWithOwner(owner, () =>
        createRenderEffect(
          () => resolved(),
          () => {},
          { transparent: true },
        ),
      )
    }
  }
  const accessor = (() => {
    const value = resolved()
    pin()
    return value
  }) as ReturnType<typeof resolveChildren>
  accessor.toArray = () => {
    const value = resolved.toArray()
    pin()
    return value
  }
  return accessor
}

const latestPublishedElement = new WeakMap<object, unknown>()

export function publishElement<T>(
  _get: Accessor<T | undefined>,
  set: (element: T | undefined) => void,
): (element: T) => VoidFunction {
  return (element) => {
    latestPublishedElement.set(set, element)
    set(element)
    return () => {
      if (latestPublishedElement.get(set) === element) {
        latestPublishedElement.delete(set)
        set(undefined)
      }
    }
  }
}

export function mergeDefinedProps<T extends Array<object>>(
  ...sources: T
): ReturnType<typeof solidMerge<T>> {
  const resolveValue = (property: PropertyKey): unknown => {
    for (let i = sources.length - 1; i >= 0; i--) {
      const source = sources[i] as Record<PropertyKey, unknown> | undefined
      if (source && property in source) {
        const value = source[property]
        if (value !== undefined) {
          return value
        }
      }
    }
    return undefined
  }

  return new Proxy(
    {},
    {
      get(_target, property, receiver) {
        if (property === $PROXY) {
          return receiver
        }
        return resolveValue(property)
      },
      has(_target, property) {
        if (property === $PROXY) {
          return true
        }
        for (let i = sources.length - 1; i >= 0; i--) {
          const source = sources[i] as Record<PropertyKey, unknown> | undefined
          if (source && property in source) {
            return true
          }
        }
        return false
      },
      ownKeys() {
        const keys = new Set<string | symbol>()
        for (const source of sources) {
          if (source) {
            for (const key of Reflect.ownKeys(source)) {
              keys.add(key)
            }
          }
        }
        return [...keys]
      },
      getOwnPropertyDescriptor(_target, property) {
        for (let i = sources.length - 1; i >= 0; i--) {
          const source = sources[i] as Record<PropertyKey, unknown> | undefined
          if (source && property in source) {
            return {
              enumerable: true,
              configurable: true,
              get() {
                return resolveValue(property)
              },
            }
          }
        }
        return undefined
      },
    },
  ) as ReturnType<typeof solidMerge<T>>
}
