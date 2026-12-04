import { render } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('menu filter parts outside FilterProvider', () => {
  it('throws a helpful error when Menu.Input is used without Menu.FilterProvider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      expect(() =>
        render(() => (
          <Menu.Root defaultOpen>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Input />
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        )),
      ).toThrow(/FilterProvider/)
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })
})
