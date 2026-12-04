import { afterEach, describe, expect, it, vi } from 'vitest'

import { createPressAndHold } from './press-and-hold'

describe('createPressAndHold', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('fires immediately on start, repeats after initial delay, and stops on pointerup', () => {
    vi.useFakeTimers()
    const onStep = vi.fn<(...args: Array<any>) => any>()

    const controller = createPressAndHold({
      onStep,
      initialDelayMs: 300,
      repeatIntervalMs: 50,
    })

    controller.start()
    expect(onStep).toHaveBeenCalledTimes(1)
    expect(controller.isActive()).toBe(true)

    vi.advanceTimersByTime(299)
    expect(onStep).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(1)
    expect(onStep).toHaveBeenCalledTimes(2)

    vi.advanceTimersByTime(150)
    expect(onStep).toHaveBeenCalledTimes(5)

    window.dispatchEvent(new Event('pointerup'))
    expect(controller.isActive()).toBe(false)

    vi.advanceTimersByTime(200)
    expect(onStep).toHaveBeenCalledTimes(5)
  })

  it('ignores non-primary mouse buttons and disabled state', () => {
    const onStep = vi.fn<(...args: Array<any>) => any>()
    let disabled = false

    const controller = createPressAndHold({
      onStep,
      isDisabled: () => disabled,
    })

    controller.start({ button: 2 } as MouseEvent)
    expect(onStep).not.toHaveBeenCalled()

    disabled = true
    controller.start({ button: 0 } as MouseEvent)
    expect(onStep).not.toHaveBeenCalled()
  })
})
