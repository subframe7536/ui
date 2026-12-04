import { createRoot } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { createTimeout } from './timeout-manager'

describe('createTimeout', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts, restarts, and clears scheduled callbacks', () => {
    vi.useFakeTimers()
    const first = vi.fn<(...args: Array<any>) => any>()
    const second = vi.fn<(...args: Array<any>) => any>()

    const timeout = createTimeout()
    expect(timeout.isStarted()).toBe(false)

    timeout.start(100, first)
    expect(timeout.isStarted()).toBe(true)

    vi.advanceTimersByTime(50)
    timeout.start(100, second)
    vi.advanceTimersByTime(60)
    expect(first).not.toHaveBeenCalled()
    expect(second).not.toHaveBeenCalled()

    vi.advanceTimersByTime(40)
    expect(second).toHaveBeenCalledTimes(1)
    expect(timeout.isStarted()).toBe(false)
  })

  it('clears pending timeouts automatically when the reactive owner disposes', () => {
    vi.useFakeTimers()
    const callback = vi.fn<(...args: Array<any>) => any>()

    const dispose = createRoot((cleanup) => {
      const timeout = createTimeout()
      timeout.start(100, callback)
      return cleanup
    })

    dispose()
    vi.advanceTimersByTime(200)
    expect(callback).not.toHaveBeenCalled()
  })
})
