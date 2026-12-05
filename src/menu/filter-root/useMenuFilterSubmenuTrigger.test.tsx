import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('menu filter submenu trigger', () => {
  it('filters submenu triggers by text and opens submenu when matched', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Alpha</Menu.Item>
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger>Export options</Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item>PDF</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.input(input, { target: { value: 'export' } })

    expect(screen.queryByRole('menuitem', { name: 'Alpha' })).toBeNull()
    const subTrigger = screen.getByRole('menuitem', { name: 'Export options' })
    fireEvent.click(subTrigger)
    expect(screen.getByRole('menuitem', { name: 'PDF' })).toBeTruthy()
  })

  it('filters submenu triggers using custom label prop over visible text', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Plain</Menu.Item>
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger label="Download formats">More</Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item>CSV</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'download' },
    })
    expect(screen.queryByRole('menuitem', { name: 'Plain' })).toBeNull()
    expect(screen.getByRole('menuitem', { name: 'More' })).toBeTruthy()
  })

  it('opens highlighted submenu trigger via ArrowRight from Menu.Input', async () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item>Copy link</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'ArrowRight' })
    await Promise.resolve()
    flush()
    expect(screen.getByRole('menuitem', { name: 'Copy link' })).toBeTruthy()
  })

  it('hides submenu trigger when query does not match and restores when cleared', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger data-testid="sub-trig">Share</Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item>Email</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.input(input, { target: { value: 'zzz' } })
    expect(screen.getByTestId('sub-trig').hasAttribute('hidden')).toBe(true)

    fireEvent.input(input, { target: { value: '' } })
    expect(screen.getByTestId('sub-trig').hasAttribute('hidden')).toBe(false)
  })
})
