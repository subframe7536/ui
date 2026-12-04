import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { PreviewCard } from '../index'

describe('<PreviewCard.Root /> detached triggers', () => {
  it('opens and closes imperatively via PreviewCard.createHandle()', () => {
    const handle = PreviewCard.createHandle<string>()

    render(() => (
      <div>
        <PreviewCard.Trigger handle={handle} id="trigger-1" href="#" payload="Alpha">
          Trigger 1
        </PreviewCard.Trigger>
        <PreviewCard.Trigger handle={handle} id="trigger-2" href="#" payload="Beta">
          Trigger 2
        </PreviewCard.Trigger>
        <PreviewCard.Root handle={handle}>
          {(ctx) => (
            <PreviewCard.Portal>
              <PreviewCard.Positioner>
                <PreviewCard.Popup data-testid="popup">{ctx.payload}</PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          )}
        </PreviewCard.Root>
      </div>
    ))

    const trigger1 = screen.getByRole('link', { name: 'Trigger 1' })
    const trigger2 = screen.getByRole('link', { name: 'Trigger 2' })

    expect(handle.isOpen).toBe(false)
    expect(screen.queryByTestId('popup')).toBeNull()

    handle.open('trigger-1')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByTestId('popup').textContent).toBe('Alpha')
    expect(trigger1.hasAttribute('data-popup-open')).toBe(true)
    expect(trigger2.hasAttribute('data-popup-open')).toBe(false)

    handle.open('trigger-2')
    flush()
    expect(screen.getByTestId('popup').textContent).toBe('Beta')
    expect(trigger1.hasAttribute('data-popup-open')).toBe(false)
    expect(trigger2.hasAttribute('data-popup-open')).toBe(true)

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByTestId('popup')).toBeNull()
    expect(trigger2.hasAttribute('data-popup-open')).toBe(false)
  })

  it('switches immediately between multiple detached triggers on hover and focus', () => {
    const handle = PreviewCard.createHandle<number>()

    render(() => (
      <div>
        <PreviewCard.Trigger handle={handle} id="t1" href="#" payload={1} delay={0}>
          Trigger 1
        </PreviewCard.Trigger>
        <PreviewCard.Trigger
          handle={handle}
          id="t2"
          href="#"
          payload={2}
          delay={2000}
          closeDelay={0}
        >
          Trigger 2
        </PreviewCard.Trigger>
        <PreviewCard.Root handle={handle}>
          {(ctx) => (
            <PreviewCard.Portal>
              <PreviewCard.Positioner>
                <PreviewCard.Popup data-testid="popup">Content: {ctx.payload}</PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          )}
        </PreviewCard.Root>
      </div>
    ))

    const trigger1 = screen.getByRole('link', { name: 'Trigger 1' })
    const trigger2 = screen.getByRole('link', { name: 'Trigger 2' })

    fireEvent.mouseEnter(trigger1)
    expect(screen.getByTestId('popup').textContent).toBe('Content: 1')

    // Moving to trigger2 while already open ignores trigger2's 2000ms delay.
    fireEvent.mouseLeave(trigger1, { relatedTarget: trigger2 })
    fireEvent.mouseEnter(trigger2)
    expect(screen.getByTestId('popup').textContent).toBe('Content: 2')

    fireEvent.mouseLeave(trigger2)
    expect(screen.queryByTestId('popup')).toBeNull()

    fireEvent.focus(trigger1)
    expect(screen.getByTestId('popup').textContent).toBe('Content: 1')

    fireEvent.focus(trigger2)
    expect(screen.getByTestId('popup').textContent).toBe('Content: 2')
  })

  it('closes when the active detached trigger unmounts', () => {
    const handle = PreviewCard.createHandle<number>()
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    const [showFirst, setShowFirst] = createSignal(true)

    render(() => (
      <div>
        <Show when={showFirst()}>
          <PreviewCard.Trigger handle={handle} id="trigger-1" href="#" payload={1} delay={0}>
            Trigger 1
          </PreviewCard.Trigger>
        </Show>
        <PreviewCard.Trigger handle={handle} id="trigger-2" href="#" payload={2} delay={0}>
          Trigger 2
        </PreviewCard.Trigger>
        <PreviewCard.Root
          handle={handle}
          defaultOpen
          defaultTriggerId="trigger-1"
          onOpenChange={onOpenChange}
        >
          {(ctx) => (
            <PreviewCard.Portal>
              <PreviewCard.Positioner>
                <PreviewCard.Popup data-testid="popup">{ctx.payload}</PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          )}
        </PreviewCard.Root>
      </div>
    ))

    expect(screen.getByTestId('popup').textContent).toBe('1')

    setShowFirst(false)
    flush()

    expect(screen.queryByTestId('popup')).toBeNull()
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.none }),
    )
  })
})
