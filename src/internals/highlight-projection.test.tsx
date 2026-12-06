import { render } from '@solidjs/testing-library'
import { Show, createEffect, createRoot, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { createHighlightProjection } from './highlight-projection'

describe('createHighlightProjection', () => {
  it('notifies only the previous and newly highlighted keys in O(1)', () => {
    const aUpdates = vi.fn<(val: boolean) => void>()
    const bUpdates = vi.fn<(val: boolean) => void>()
    const cUpdates = vi.fn<(val: boolean) => void>()

    let a!: () => boolean
    let b!: () => boolean
    let c!: () => boolean
    let projection!: ReturnType<typeof createHighlightProjection<string>>

    const dispose = createRoot((d) => {
      projection = createHighlightProjection<string>()

      a = projection.useHighlighted(() => 'a')
      b = projection.useHighlighted(() => 'b')
      c = projection.useHighlighted(() => 'c')

      createEffect(a, (v) => aUpdates(v))
      createEffect(b, (v) => bUpdates(v))
      createEffect(c, (v) => cUpdates(v))
      return d
    })

    flush()
    aUpdates.mockClear()
    bUpdates.mockClear()
    cUpdates.mockClear()

    projection.setActive('a')
    flush()
    expect(a()).toBe(true)
    expect(b()).toBe(false)
    expect(c()).toBe(false)
    expect(aUpdates).toHaveBeenCalledTimes(1)
    expect(aUpdates).toHaveBeenCalledWith(true)
    expect(bUpdates).not.toHaveBeenCalled()
    expect(cUpdates).not.toHaveBeenCalled()

    aUpdates.mockClear()
    projection.setActive('b')
    flush()
    expect(a()).toBe(false)
    expect(b()).toBe(true)
    expect(c()).toBe(false)
    expect(aUpdates).toHaveBeenCalledTimes(1)
    expect(aUpdates).toHaveBeenCalledWith(false)
    expect(bUpdates).toHaveBeenCalledTimes(1)
    expect(bUpdates).toHaveBeenCalledWith(true)
    expect(cUpdates).not.toHaveBeenCalled()

    dispose()
  })

  it('cleans up stale key entries when unmounted or when key changes', () => {
    const projection = createHighlightProjection<string>('a')
    const [key, setKey] = createSignal<string>('a')
    const [mounted, setMounted] = createSignal(true)

    function Item() {
      const highlighted = projection.useHighlighted(key)
      return <span data-highlighted={highlighted() ? '' : undefined}>{key()}</span>
    }

    const { container } = render(() => (
      <Show when={mounted()}>
        <Item />
      </Show>
    ))

    flush()
    expect(projection.entryCount()).toBe(1)
    expect(container.querySelector('span')?.hasAttribute('data-highlighted')).toBe(true)

    setKey('b')
    flush()
    expect(projection.entryCount()).toBe(1)
    expect(container.querySelector('span')?.hasAttribute('data-highlighted')).toBe(false)

    projection.setActive('b')
    flush()
    expect(projection.activeKey()).toBe('b')
    expect(container.querySelector('span')?.hasAttribute('data-highlighted')).toBe(true)

    setMounted(false)
    flush()
    expect(projection.entryCount()).toBe(0)

    projection.setActive(null)
    flush()
    expect(projection.activeKey()).toBeUndefined()
  })
})
