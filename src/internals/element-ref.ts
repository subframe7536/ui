import type { Accessor } from 'solid-js'
import { getOwner, onCleanup, onSettled, untrack } from 'solid-js'

/**
 * Creates a `ref` callback that registers an element via `register` and automatically
 * unregisters it when the element changes or the calling owner cleans up.
 *
 * Must be called in a reactive owner (component body), not inside a `ref` callback.
 */
export function createElementRegistrationRef<T extends Element = HTMLElement>(
  register: (element: T) => (() => void) | void,
): (element: T) => void {
  let current: T | undefined
  let unregister: (() => void) | void

  const release = (): void => {
    if (current === undefined) {
      return
    }
    const cleanup = unregister
    current = undefined
    unregister = undefined
    cleanup?.()
  }

  let settled = false
  if (getOwner()) {
    // Run cleanup from `onSettled` so signal writes (e.g. `set(undefined)`) execute in an
    // imperative teardown scope (`cleaning = false`) instead of `onCleanup`'s owned scope,
    // while still cleaning up synchronous `createRoot` disposals before effects settle.
    onSettled(() => {
      settled = true
      return release
    })
    onCleanup(() => {
      if (!settled) {
        release()
      }
    })
  }

  return (element: T) => {
    if (current === element) {
      return
    }
    release()
    current = element
    unregister = register(element)
  }
}

/**
 * Creates a `ref` callback that binds an element to a context setter (e.g. `ctx.setPopupElement`)
 * and clears it to `undefined` on cleanup. When `getCurrent` is provided, cleanup only clears
 * the context if this element is still the currently registered one.
 */
export function createElementSetterRef<T extends Element = HTMLElement>(
  set: (element: T | undefined) => void,
  getCurrent?: Accessor<T | null | undefined>,
): (element: T) => void {
  return createElementRegistrationRef<T>((element) => {
    set(element)
    return () => {
      if (!getCurrent || untrack(getCurrent) === element) {
        set(undefined)
      }
    }
  })
}
