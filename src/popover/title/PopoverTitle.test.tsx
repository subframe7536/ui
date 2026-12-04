import { cleanup, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Popover } from '../index'

afterEach(cleanup)

describe('<Popover.Title />', () => {
  it('labels the popup element with its generated id', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Trigger>Trigger</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title>Popover Heading</Popover.Title>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const heading = screen.getByRole('heading', { name: 'Popover Heading' })
    expect(heading.tagName).toBe('H2')
    expect(heading.id).not.toBe('')
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe(heading.id)
  })

  it('supports a custom id and keeps generated id when id is undefined', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title id="custom-title">Custom Title</Popover.Title>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    expect(screen.getByRole('heading').id).toBe('custom-title')
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe('custom-title')

    cleanup()

    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title id={undefined}>Generated Title</Popover.Title>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const title = screen.getByRole('heading')
    expect(title.id).not.toBe('')
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe(title.id)
  })

  it('supports render prop (string tag + function)', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title render="h3">H3 Title</Popover.Title>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const h3 = screen.getByRole('heading', { name: 'H3 Title' })
    expect(h3.tagName).toBe('H3')
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe(h3.id)

    cleanup()

    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title render={(props) => <h4 {...props} id="render-title" />}>
                H4 Title
              </Popover.Title>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const h4 = screen.getByRole('heading', { name: 'H4 Title' })
    expect(h4.tagName).toBe('H4')
    expect(h4.id).toBe('render-title')
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe('render-title')
  })

  it('does not let an older title that unmounts clear a newer title id', () => {
    const [withOld, setWithOld] = createSignal(true)
    const [withNew, setWithNew] = createSignal(false)

    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Show when={withOld()}>
                <Popover.Title id="old-title">Old</Popover.Title>
              </Show>
              <Show when={withNew()}>
                <Popover.Title id="new-title">New</Popover.Title>
              </Show>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const popup = screen.getByRole('dialog')
    expect(popup.getAttribute('aria-labelledby')).toBe('old-title')

    setWithNew(true)
    flush()
    expect(popup.getAttribute('aria-labelledby')).toBe('new-title')

    setWithOld(false)
    flush()

    expect(popup.getAttribute('aria-labelledby')).toBe('new-title')
  })

  it('throws when rendered outside Popover.Root', () => {
    expect(() => render(() => <Popover.Title>Title</Popover.Title>)).toThrow(
      /usePopoverContext must be used/,
    )
  })
})
