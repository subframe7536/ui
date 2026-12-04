import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { ContextMenu } from '../index'

describe('<ContextMenu.Root /> non-mac behavior', () => {
  it('stays open on quick mouseup after contextmenu and closes on outside pointerdown', () => {
    render(() => (
      <div>
        <ContextMenu.Root>
          <ContextMenu.Trigger>Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Cut</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
        <button type="button">Outside</button>
      </div>
    ))

    const trigger = screen.getByText('Area')
    fireEvent.contextMenu(trigger, { clientX: 50, clientY: 50 })
    fireEvent.mouseUp(trigger)
    expect(screen.getByRole('menu')).toBeTruthy()

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }))
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
