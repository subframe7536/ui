import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'
import type { MenuRootActions } from '../root/MenuRoot'

describe('<Menu.Popup /> transition state', () => {
  it('supports preventUnmountOnClose and actionsRef.unmount()', () => {
    let actions: MenuRootActions | undefined
    const onComplete = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(next, details) => {
          if (!next) {
            details.preventUnmountOnClose()
          }
        }}
        onOpenChangeComplete={onComplete}
      >
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    // Still mounted because preventUnmountOnClose was called
    expect(screen.getByRole('menu').getAttribute('data-closed')).toBe('')

    actions?.unmount()
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
    expect(onComplete).toHaveBeenCalledWith(false)
  })
})
