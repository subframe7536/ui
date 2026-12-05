import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> submenu pointer focus', () => {
  it('keeps DOM focus on submenu Menu.Input when hovering submenu items', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input aria-label="Sub search" />
                        <Menu.List>
                          <Menu.Item>Item A</Menu.Item>
                          <Menu.Item>Item B</Menu.Item>
                        </Menu.List>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.FilterProvider>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'More' }))
    const input = screen.getByRole('searchbox', { name: 'Sub search' })
    expect(document.activeElement).toBe(input)

    const itemB = screen.getByRole('menuitem', { name: 'Item B' })
    fireEvent.pointerMove(itemB, { pointerType: 'mouse' })
    expect(itemB.getAttribute('data-highlighted')).toBe('')
    expect(document.activeElement).toBe(input)
  })

  it('keeps data-highlighted on submenu Menu.Input during mouse hover over items', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input aria-label="Sub search" />
                        <Menu.List>
                          <Menu.Item>Item A</Menu.Item>
                        </Menu.List>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.FilterProvider>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'More' }))
    const input = screen.getByRole('searchbox', { name: 'Sub search' })
    fireEvent.pointerDown(input)
    fireEvent.pointerMove(screen.getByRole('menuitem', { name: 'Item A' }), {
      pointerType: 'mouse',
    })
    expect(input.getAttribute('data-highlighted')).toBe('')
  })

  it('clears submenu item highlight on pointer leave when autoHighlight is not always', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input aria-label="Sub search" />
                        <Menu.List>
                          <Menu.Item>Item A</Menu.Item>
                        </Menu.List>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.FilterProvider>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'More' }))
    const itemA = screen.getByRole('menuitem', { name: 'Item A' })
    fireEvent.pointerMove(itemA, { pointerType: 'mouse' })
    expect(itemA.getAttribute('data-highlighted')).toBe('')
    fireEvent.pointerLeave(itemA, { pointerType: 'mouse' })
    expect(itemA.hasAttribute('data-highlighted')).toBe(false)
  })

  it('switches from pointer modality back to keyboard modality on ArrowDown in submenu input', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input aria-label="Sub search" />
                        <Menu.List>
                          <Menu.Item>Item A</Menu.Item>
                          <Menu.Item>Item B</Menu.Item>
                        </Menu.List>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.FilterProvider>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'More' }))
    const input = screen.getByRole('searchbox', { name: 'Sub search' })
    fireEvent.pointerMove(screen.getByRole('menuitem', { name: 'Item A' }), {
      pointerType: 'mouse',
    })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Item B' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    expect(input.hasAttribute('data-highlighted')).toBe(false)
  })
})
