import { render } from '@solidjs/testing-library'
import { Errored } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('menu filter parts outside FilterProvider', () => {
  it('throws a helpful error when Menu.Input is used without Menu.FilterProvider', () => {
    let caught: unknown
    render(() => (
      <Errored
        fallback={(err) => {
          caught = err()
          return null
        }}
      >
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Errored>
    ))
    expect(caught).toBeInstanceOf(Error)
    expect((caught as Error).message).toMatch(/Menu\.FilterProvider/)
  })

  it('throws a helpful error when Menu.Clear is used without Menu.FilterProvider', () => {
    let caught: unknown
    render(() => (
      <Errored
        fallback={(err) => {
          caught = err()
          return null
        }}
      >
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Clear>Clear</Menu.Clear>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Errored>
    ))
    expect(caught).toBeInstanceOf(Error)
    expect((caught as Error).message).toMatch(/Menu\.FilterProvider/)
  })

  it('throws a helpful error when Menu.Empty is used without Menu.FilterProvider', () => {
    let caught: unknown
    render(() => (
      <Errored
        fallback={(err) => {
          caught = err()
          return null
        }}
      >
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Empty>Nothing here</Menu.Empty>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Errored>
    ))
    expect(caught).toBeInstanceOf(Error)
    expect((caught as Error).message).toMatch(/Menu\.FilterProvider/)
  })
})
