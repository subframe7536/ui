import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('Menu filter parts outside FilterProvider', () => {
  it('throws a helpful error when Menu.Input is used without Menu.FilterProvider', () => {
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
  })
})
