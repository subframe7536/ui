import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Positioner />', () => {
  it('sets data-side, data-align, and data-open when mounted', () => {
    render(() => (
      <Combobox.Root items={['A']} open>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner" side="top" align="end">
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="A">A</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('data-side')).toBe('top')
    expect(positioner.getAttribute('data-align')).toBe('end')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.getAttribute('role')).toBe('presentation')
  })

  it('supports data-empty when filtered items are empty', () => {
    render(() => (
      <Combobox.Root items={[]} open>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner">
            <Combobox.Popup>
              <Combobox.Empty>Empty</Combobox.Empty>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('positioner').hasAttribute('data-empty')).toBe(true)
  })

  it('does not lock body scroll when closed with controlled empty multiple value', () => {
    const [val, setVal] = createSignal<Array<string>>([])
    document.body.removeAttribute('style')
    document.documentElement.removeAttribute('style')

    const { unmount } = render(() => (
      <Combobox.Root multiple value={val()}>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner">
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="A">A</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    setVal([])
    flush()

    expect(document.body.style.overflowX).not.toBe('hidden')
    expect(document.body.style.overflowY).not.toBe('hidden')
    expect(document.documentElement.style.overflowX).not.toBe('hidden')
    expect(document.documentElement.style.overflowY).not.toBe('hidden')

    unmount()
  })

  it('exposes anchor width CSS variable and supports custom render prop', () => {
    render(() => (
      <Combobox.Root items={['A']} open>
        <Combobox.InputGroup>
          <Combobox.Input />
          <Combobox.Trigger>Open</Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner
            data-testid="positioner"
            side="bottom"
            align="start"
            render={(props, state) => (
              <section
                {...props}
                data-custom-side={state.side}
                data-custom-open={String(state.open)}
              />
            )}
          >
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="A">A</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const positioner = screen.getByTestId('positioner')
    expect(positioner.tagName).toBe('SECTION')
    expect(positioner.getAttribute('data-custom-side')).toBe('bottom')
    expect(positioner.getAttribute('data-custom-open')).toBe('true')
  })
})

describe('combobox internal backdrop', () => {
  it('renders a backdrop before the positioner only when modal', () => {
    const view = render(() => (
      <Combobox.Root items={['a']} defaultOpen modal>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner">
            <Combobox.Popup />
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()
    const backdrop = screen.getByTestId('positioner').previousElementSibling as HTMLElement
    expect(backdrop.hasAttribute('data-base-ui-inert')).toBe(true)
    view.unmount()

    render(() => (
      <Combobox.Root items={['a']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="positioner">
            <Combobox.Popup />
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()
    expect(screen.getByTestId('positioner').previousElementSibling).toBeNull()
  })
})
