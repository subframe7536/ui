import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Trigger', () => {
  it('supports nativeButton={false} with keyboard activation', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger
          nativeButton={false}
          render={(props) => <span {...props}>Open Span</span>}
        />
        <Dialog.Portal>
          <Dialog.Popup>Span Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open Span' })
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger.getAttribute('tabindex')).toBe('0')
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('supports string tag name in render prop (e.g. render="a")', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger render="a">Open Link</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Link Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open Link' })
    expect(trigger.tagName).toBe('A')
    expect(trigger.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('ignores interaction when disabled', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger disabled>Disabled Trigger</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Hidden Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Disabled Trigger' }) as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
    expect(trigger.hasAttribute('data-disabled')).toBe(true)

    fireEvent.click(trigger)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
