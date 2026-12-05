import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.GroupLabel />', () => {
  describe('a11y attributes', () => {
    it('wires label id to parent group aria-labelledby', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Group>
                  <Combobox.GroupLabel>Label</Combobox.GroupLabel>
                </Combobox.Group>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()

      const group = screen.getByRole('group')
      const label = screen.getByText('Label')
      expect(group.getAttribute('aria-labelledby')).toBe(label.id)
    })

    it('sets role="presentation" by default', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Group>
                  <Combobox.GroupLabel>Label</Combobox.GroupLabel>
                </Combobox.Group>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()

      expect(screen.getByText('Label').getAttribute('role')).toBe('presentation')
    })

    it('allows passing aria-hidden attribute', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Group>
                  <Combobox.GroupLabel aria-hidden="true">Label</Combobox.GroupLabel>
                </Combobox.Group>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()

      expect(screen.getByText('Label').getAttribute('aria-hidden')).toBe('true')
    })

    it('uses provided id in aria-labelledby', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Group>
                  <Combobox.GroupLabel id="test-group">Label</Combobox.GroupLabel>
                </Combobox.Group>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('test-group')
    })

    it('does not let an older label cleanup clear a newer label', () => {
      const [labels, setLabels] = createSignal<'old' | 'both' | 'new'>('old')

      render(() => (
        <Combobox.Root open>
          <Combobox.Group>
            <Show when={labels() !== 'new'}>
              <Combobox.GroupLabel id="old-label">Old</Combobox.GroupLabel>
            </Show>
            <Show when={labels() !== 'old'}>
              <Combobox.GroupLabel id="new-label">New</Combobox.GroupLabel>
            </Show>
          </Combobox.Group>
        </Combobox.Root>
      ))
      flush()

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('old-label')

      setLabels('both')
      flush()
      expect(group.getAttribute('aria-labelledby')).toBe('new-label')

      setLabels('new')
      flush()
      expect(group.getAttribute('aria-labelledby')).toBe('new-label')
    })
  })

  describe('prop: render', () => {
    it('labels the group with custom render function and id', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Group>
                  <Combobox.GroupLabel
                    id="custom"
                    render={(props) => <span {...props} data-testid="custom-label" />}
                  >
                    Label
                  </Combobox.GroupLabel>
                </Combobox.Group>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()

      const label = screen.getByTestId('custom-label')
      expect(label.tagName).toBe('SPAN')
      expect(label.id).toBe('custom')
      expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom')
    })

    it('supports intrinsic tag string render prop and class/style functions', () => {
      render(() => (
        <Combobox.Root open>
          <Combobox.Group>
            <Combobox.GroupLabel
              render="h3"
              id="heading-label"
              class={() => 'group-hdr'}
              style={() => ({ 'font-weight': '600' })}
            >
              Fruits
            </Combobox.GroupLabel>
          </Combobox.Group>
        </Combobox.Root>
      ))
      flush()

      const label = screen.getByText('Fruits')
      expect(label.tagName).toBe('H3')
      expect(label.className).toBe('group-hdr')
      expect(label.style.fontWeight).toBe('600')
      expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('heading-label')
    })
  })
})
