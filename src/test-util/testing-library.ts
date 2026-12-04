import { flush } from 'solid-js'

import { fireEvent as domFireEvent } from '#tl'

// `#tl` is a vitest alias, so the resolver cannot see its named exports.
// oxlint-disable-next-line import/export
export * from '#tl'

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
    return (...args: Array<unknown>) => {
      const result: unknown = (value as (...args: Array<unknown>) => unknown).apply(target, args)
      flush()
      return result
    }
  },
})
