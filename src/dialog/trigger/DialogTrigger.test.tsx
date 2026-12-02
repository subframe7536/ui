import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Trigger', () => {
  it('supports nativeButton={false} with keyboard activation', () => {
    const { getByRole, queryByRole } = render(() => (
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

    const trigger = getByRole('button', { name: 'Open Span' })
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger.getAttribute('tabindex')).toBe('0')
    expect(queryByRole('dialog')).toBeNull()

    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(getByRole('dialog')).toBeTruthy()
  })

  it('ignores interaction when disabled', () => {
    const { getByRole, queryByRole } = render(() => (
      <Dialog.Root>
        <Dialog.Trigger disabled>Disabled Trigger</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Hidden Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = getByRole('button', { name: 'Disabled Trigger' }) as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
    expect(trigger.hasAttribute('data-disabled')).toBe(true)

    fireEvent.click(trigger)
    expect(queryByRole('dialog')).toBeNull()
  })
})
