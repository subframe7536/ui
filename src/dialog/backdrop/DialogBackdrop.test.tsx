import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Backdrop', () => {
  it('renders presentation role, transition data attributes, functional class/style, and render prop', () => {
    let backdropNode: HTMLDivElement | undefined

    render(() => (
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal keepMounted>
          <Dialog.Backdrop
            data-testid="backdrop"
            ref={(el) => {
              backdropNode = el
            }}
            class={(state) => ['backdrop-base', state.open ? 'is-open' : 'is-closed']}
            style={(state) => ({ opacity: state.open ? '1' : '0' })}
            render={(props) => <div {...props} data-custom="backdrop" />}
          />
          <Dialog.Popup>Body</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdropNode).toBe(backdrop)
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.getAttribute('data-custom')).toBe('backdrop')
    expect(backdrop.hasAttribute('data-closed')).toBe(true)
    expect(backdrop.hasAttribute('data-open')).toBe(false)
    expect(backdrop.className).toContain('is-closed')
    expect(backdrop.style.opacity).toBe('0')

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(backdrop.hasAttribute('data-open')).toBe(true)
    expect(backdrop.hasAttribute('data-closed')).toBe(false)
    expect(backdrop.className).toContain('is-open')
    expect(backdrop.style.opacity).toBe('1')
  })
})
