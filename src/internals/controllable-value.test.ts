import { createRoot, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { createControllableValue } from './controllable-value'
import { composeHandlers, ensureBaseUIEvent } from './events'
import { valueToPercent } from './utils'

describe('internals regression coverage', () => {
  it('createControllableValue handles consecutive synchronous writes without flush()', () => {
    const onChange = vi.fn<(next: boolean, details: { isCanceled?: boolean }) => void>()

    let dispose!: () => void
    const [value, setValue] = createRoot((d) => {
      dispose = d
      return createControllableValue<boolean, { isCanceled?: boolean }>({
        value: () => undefined,
        defaultValue: () => false,
        onChange,
      })
    })

    // Two synchronous transitions in the same microtask (no flush() in between)
    setValue(true, {})
    setValue(false, {})

    flush()
    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onChange.mock.calls[0]?.[0]).toBe(true)
    expect(onChange.mock.calls[1]?.[0]).toBe(false)
    expect(value()).toBe(false)
    dispose()
  })

  it('composeHandlers invokes ensureBaseUIEvent and respects preventBaseUIHandler even without userHandler', () => {
    const internalHandler = vi.fn<(event: Event) => void>()
    const composed = composeHandlers(undefined, internalHandler)

    const event = new Event('click')
    const baseEvent = ensureBaseUIEvent(event)
    baseEvent.preventBaseUIHandler()

    composed(event as any)
    expect(internalHandler).not.toHaveBeenCalled()

    const normalEvent = new Event('click')
    composed(normalEvent as any)
    expect(internalHandler).toHaveBeenCalledTimes(1)
    expect(typeof (normalEvent as any).preventBaseUIHandler).toBe('function')
  })

  it('valueToPercent returns 0 instead of NaN when min equals max', () => {
    expect(valueToPercent(50, 50, 50)).toBe(0)
    expect(valueToPercent(0, 0, 0)).toBe(0)
  })
})
