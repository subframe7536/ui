import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Tooltip } from '../index'

describe('<Tooltip.Portal />', () => {
  it('renders popup into a custom container and unmounts when closed', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Trigger</Tooltip.Trigger>
        <Tooltip.Portal container={container}>
          <Tooltip.Positioner>
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    expect(container.querySelector('[data-testid="popup"]')).toBeNull()

    const trigger = screen.getByRole('button', { name: 'Trigger' })
    fireEvent.mouseEnter(trigger)
    expect(container.querySelector('[data-testid="popup"]')).not.toBeNull()

    fireEvent.mouseLeave(trigger)
    expect(container.querySelector('[data-testid="popup"]')).toBeNull()

    container.remove()
  })

  it('keeps popup mounted with hidden attribute when keepMounted is true', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Trigger</Tooltip.Trigger>
        <Tooltip.Portal keepMounted>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.hasAttribute('hidden')).toBe(true)
    expect(popup.hasAttribute('data-closed')).toBe(true)

    const trigger = screen.getByRole('button', { name: 'Trigger' })
    fireEvent.mouseEnter(trigger)
    expect(popup.hasAttribute('hidden')).toBe(false)
    expect(popup.hasAttribute('data-open')).toBe(true)
  })

  it('throws when Tooltip.Positioner is rendered outside Tooltip.Portal', () => {
    const spyErr = vi.spyOn(console, 'error').mockImplementation(() => {})
    const spyWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      expect(() =>
        render(() => (
          <Tooltip.Root defaultOpen>
            <Tooltip.Positioner>
              <Tooltip.Popup>Content</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Root>
        )),
      ).toThrow('Base UI: <Tooltip.Portal> is missing.')
    } finally {
      spyErr.mockRestore()
      spyWarn.mockRestore()
    }
  })
})
