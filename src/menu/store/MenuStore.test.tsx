import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

import { createMenuHandle } from './MenuHandle'

describe('menuHandle / store', () => {
  it('opens and closes imperatively via handle', () => {
    const handle = createMenuHandle<{ label: string }>()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="t1" payload={{ label: 'Alpha' }}>
          Open Alpha
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          {({ payload }) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>{payload?.label ?? 'None'}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </div>
    ))

    expect(handle.isOpen).toBe(false)
    handle.open('t1')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'Alpha' })).toBeTruthy()

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('menu')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Open Alpha' }))
    expect(handle.isOpen).toBe(true)
  })
})
