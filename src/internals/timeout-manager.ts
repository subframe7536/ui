import { getOwner, onCleanup } from 'solid-js'

export interface TimeoutController {
  /**
   * Starts (or restarts) the timer for `delay` milliseconds.
   */
  start: (delay: number, fn: () => void) => void
  /**
   * Cancels any pending timer.
   */
  clear: () => void
  /**
   * Returns `true` when a timer is currently scheduled.
   */
  isStarted: () => boolean
}

/**
 * Cancellable single-slot timeout manager that automatically cleans up when its SolidJS
 * reactive owner is disposed.
 */
export function createTimeout(): TimeoutController {
  let timerId: ReturnType<typeof setTimeout> | undefined

  function clear(): void {
    if (timerId !== undefined) {
      clearTimeout(timerId)
      timerId = undefined
    }
  }

  function start(delay: number, fn: () => void): void {
    clear()
    timerId = setTimeout(() => {
      timerId = undefined
      fn()
    }, delay)
  }

  function isStarted(): boolean {
    return timerId !== undefined
  }

  if (getOwner()) {
    onCleanup(clear)
  }

  return {
    start,
    clear,
    isStarted,
  }
}
