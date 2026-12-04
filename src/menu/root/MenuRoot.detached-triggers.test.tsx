import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Root /> detached triggers', () => {
  it('switches payloads across multiple detached triggers', () => {
    const handle = Menu.createHandle<{ title: string }>()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="trig-a" payload={{ title: 'First' }}>
          Trigger A
        </Menu.Trigger>
        <Menu.Trigger handle={handle} id="trig-b" payload={{ title: 'Second' }}>
          Trigger B
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          {({ payload }) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>{payload?.title ?? 'Empty'}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </div>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Trigger A' }))
    expect(screen.getByRole('menuitem', { name: 'First' })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Trigger B' }))
    expect(screen.getByRole('menuitem', { name: 'Second' })).toBeTruthy()
  })
})
