import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Popover } from '../index'

afterEach(cleanup)

describe('<Popover.Popup />', () => {
  describe('prop: id', () => {
    it('generates a default id and connects trigger aria-controls', () => {
      render(() => (
        <Popover.Root defaultOpen>
          <Popover.Trigger>Toggle</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup>Body</Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ))

      const popup = screen.getByRole('dialog')
      const trigger = screen.getByRole('button', { name: 'Toggle' })
      expect(popup.id).not.toBe('')
      expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    })

    it('uses a custom id and updates trigger aria-controls reactively', () => {
      const [popupId, setPopupId] = createSignal('custom-popup-1')

      render(() => (
        <Popover.Root defaultOpen>
          <Popover.Trigger>Toggle</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup id={popupId()}>Body</Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ))

      const popup = screen.getByRole('dialog')
      const trigger = screen.getByRole('button', { name: 'Toggle' })
      expect(popup.id).toBe('custom-popup-1')
      expect(trigger.getAttribute('aria-controls')).toBe('custom-popup-1')

      setPopupId('custom-popup-2')
      flush()
      expect(popup.id).toBe('custom-popup-2')
      expect(trigger.getAttribute('aria-controls')).toBe('custom-popup-2')
    })
  })

  it('supports Portal keepMounted and custom container', () => {
    const container = document.createElement('div')
    document.body.append(container)

    render(() => (
      <Popover.Root>
        <Popover.Trigger>Toggle</Popover.Trigger>
        <Popover.Portal container={container} keepMounted>
          <Popover.Backdrop data-testid="backdrop" />
          <Popover.Positioner data-testid="positioner">
            <Popover.Popup data-testid="popup">Kept mounted</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const popup = screen.getByTestId('popup')
    const backdrop = screen.getByTestId('backdrop')
    expect(container.contains(popup)).toBe(true)
    expect(popup.hasAttribute('hidden')).toBe(true)
    expect(popup.hasAttribute('data-closed')).toBe(true)
    expect(backdrop.hasAttribute('hidden')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }))
    expect(popup.hasAttribute('hidden')).toBe(false)
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(backdrop.hasAttribute('hidden')).toBe(false)

    container.remove()
  })

  it('traps Tab focus inside popup when modal="trap-focus"', () => {
    render(() => (
      <Popover.Root defaultOpen modal="trap-focus">
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <button>First</button>
              <Popover.Close>Last</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const first = screen.getByRole('button', { name: 'First' })
    const last = screen.getByRole('button', { name: 'Last' })

    expect(document.activeElement).toBe(first)

    last.focus()
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(document.activeElement).toBe(first)

    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(last)
  })

  it('supports initialFocus and finalFocus targets', () => {
    let secondInput: HTMLInputElement | undefined
    let outsideTarget: HTMLButtonElement | undefined

    render(() => (
      <div>
        <button
          ref={(el) => {
            outsideTarget = el
          }}
        >
          Return Target
        </button>
        <Popover.Root>
          <Popover.Trigger>Open</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup initialFocus={() => secondInput} finalFocus={() => outsideTarget}>
                <input aria-label="First" />
                <input
                  aria-label="Second"
                  ref={(el) => {
                    secondInput = el
                  }}
                />
                <Popover.Close>Close</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(document.activeElement).toBe(secondInput)

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(document.activeElement).toBe(outsideTarget)
  })

  it('does not move focus when initialFocus={false} and finalFocus={false}', () => {
    render(() => (
      <div>
        <button>External Focus</button>
        <Popover.Root>
          <Popover.Trigger>Open</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup initialFocus={false} finalFocus={false}>
                <input aria-label="Inside" />
                <Popover.Close>Close</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    ))

    const external = screen.getByRole('button', { name: 'External Focus' })
    external.focus()
    expect(document.activeElement).toBe(external)

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(document.activeElement).toBe(external)

    const inside = screen.getByLabelText('Inside')
    inside.focus()
    expect(document.activeElement).toBe(inside)

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(document.activeElement).not.toBe(screen.getByRole('button', { name: 'Open' }))
  })

  it('sets --popup-width and --popup-height CSS variables when mounted', () => {
    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup data-testid="popup">Sized content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.style.getPropertyValue('--popup-width')).toMatch(/px$/)
    expect(popup.style.getPropertyValue('--popup-height')).toMatch(/px$/)
  })

  it('supports Popover.Close disabled and non-native button props', () => {
    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Close disabled>Disabled Close</Popover.Close>
              <Popover.Close render={(p) => <span {...p} />} nativeButton={false}>
                Span Close
              </Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const disabledClose = screen.getByRole('button', { name: 'Disabled Close' })
    fireEvent.click(disabledClose)
    expect(screen.getByRole('dialog')).toBeTruthy()

    const spanClose = screen.getByRole('button', { name: 'Span Close' })
    expect(spanClose.tagName).toBe('SPAN')
    fireEvent.keyDown(spanClose, { key: 'Enter' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports render prop and transition data attributes on Popup and Backdrop', () => {
    render(() => (
      <Popover.Root>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Portal>
          <Popover.Backdrop
            data-testid="backdrop"
            class={(s) => (s.open ? 'bd-open' : 'bd-closed')}
          />
          <Popover.Positioner>
            <Popover.Popup
              class={(s) => (s.open ? 'pop-open' : 'pop-closed')}
              render={(props, state) => (
                <section {...props} data-side-state={state.side}>
                  Custom Section Popup
                </section>
              )}
            />
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('dialog')
    expect(popup.tagName).toBe('SECTION')
    expect(popup.classList.contains('pop-open')).toBe(true)
    expect(popup.getAttribute('data-side-state')).toBe('bottom')
    expect(popup.hasAttribute('data-open')).toBe(true)

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.classList.contains('bd-open')).toBe(true)
    expect(backdrop.hasAttribute('data-open')).toBe(true)
  })

  it('preserves auto-generated popup id and aria-controls when id={undefined} is passed explicitly', () => {
    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Trigger>Trigger</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup id={undefined}>Body</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))
    flush()

    const trigger = screen.getByRole('button', { name: 'Trigger' })
    const popup = screen.getByRole('dialog')
    expect(popup.id).toBeTruthy()
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
  })

  it('does not steal focus back to trigger when dismissed by outside press on another focusable element', () => {
    render(() => (
      <div>
        <Popover.Root>
          <Popover.Trigger>Open</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup>
                <button type="button">Inside</button>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
        <button type="button">Outside Button</button>
      </div>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    const outsideButton = screen.getByRole('button', { name: 'Outside Button' })

    fireEvent.click(trigger)
    flush()
    expect(screen.getByRole('dialog')).toBeTruthy()

    // Simulate clicking outside focusable button: pointerdown dismisses and outsideButton receives focus.
    fireEvent.pointerDown(outsideButton, { button: 0, pointerType: 'mouse' })
    outsideButton.focus()
    flush()

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(outsideButton)
  })
})
