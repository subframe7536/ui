import { flush } from 'solid-js'
import { vi } from 'vitest'

import { createEvent, fireEvent as domFireEvent } from '#tl'

// `#tl` is a vitest alias, so the resolver cannot see its named exports.
// oxlint-disable-next-line import/export
export * from '#tl'

type CreateEventMap = typeof createEvent & Record<string, unknown>

export const fireEvent = new Proxy(domFireEvent, {
  apply(target, thisArg, args: Array<unknown>) {
    const result: unknown = Reflect.apply(target, thisArg, args)
    flush()
    return result
  },
  get(target, prop, receiver) {
    const value: unknown = Reflect.get(target, prop, receiver)
    if (typeof value !== 'function') {
      return value
    }
    const eventFactory =
      typeof prop === 'string' ? (createEvent as CreateEventMap)[prop] : undefined
    return (...args: Array<unknown>) => {
      let result: unknown
      // Under Vitest `vmThreads`, jsdom's `Event` constructor reads `Date.now()` from the
      // worker realm rather than the test VM context's fake clock; sync `timeStamp` when faked.
      if (typeof eventFactory === 'function' && vi.isFakeTimers()) {
        const [node, init] = args as [Element, Record<string, unknown> | undefined]
        const event = (eventFactory as (node: Element, init?: Record<string, unknown>) => Event)(
          node,
          init,
        )
        const fakeTimeStamp =
          init && typeof init.timeStamp === 'number' ? init.timeStamp : Date.now()
        Object.defineProperty(event, 'timeStamp', {
          configurable: true,
          value: fakeTimeStamp,
        })
        result = domFireEvent(node, event)
      } else {
        result = (value as (...args: Array<unknown>) => unknown).apply(target, args)
      }
      flush()
      return result
    }
  },
})
