import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.GroupLabel />', () => {
  it('throws when rendered outside Menu.Group or Menu.RadioGroup', () => {
    expect(() => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.GroupLabel>Orphan</Menu.GroupLabel>
        </Menu.Root>
      ))
    }).toThrow(/MenuGroupContext is missing/)
  })

  describe('a11y attributes', () => {
    it('is hidden from the accessibility tree by default', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel>Test group</Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const groupLabel = screen.getByText('Test group')
      expect(groupLabel.getAttribute('aria-hidden')).toBe('true')
    })

    it('allows overriding aria-hidden', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel aria-hidden={undefined}>Test group</Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const groupLabel = screen.getByText('Test group')
      expect(groupLabel.hasAttribute('aria-hidden')).toBe(false)
    })

    it('references the generated id in Group aria-labelledby', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel>Test group</Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const group = screen.getByRole('group')
      const groupLabel = screen.getByText('Test group')
      expect(groupLabel.id).toBeTruthy()
      expect(group.getAttribute('aria-labelledby')).toBe(groupLabel.id)
    })

    it('references the provided id in Group aria-labelledby', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel id="test-group">Test group</Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('test-group')
    })

    it('references the generated id in RadioGroup aria-labelledby', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.RadioGroup>
                  <Menu.GroupLabel>Radio group label</Menu.GroupLabel>
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const radioGroup = screen.getByRole('group')
      const groupLabel = screen.getByText('Radio group label')
      expect(radioGroup.getAttribute('aria-labelledby')).toBe(groupLabel.id)
    })

    it('references the provided id in RadioGroup aria-labelledby', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.RadioGroup>
                  <Menu.GroupLabel id="radio-group-id">Radio group label</Menu.GroupLabel>
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const radioGroup = screen.getByRole('group')
      expect(radioGroup.getAttribute('aria-labelledby')).toBe('radio-group-id')
    })

    it('clears aria-labelledby when GroupLabel unmounts', () => {
      const [show, setShow] = createSignal(true)
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Show when={show()}>
                    <Menu.GroupLabel id="ephemeral-label">Ephemeral</Menu.GroupLabel>
                  </Show>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('ephemeral-label')

      setShow(false)
      flush()
      expect(group.hasAttribute('aria-labelledby')).toBe(false)
    })

    it('does not let an older label cleanup clear a newer label', () => {
      const [labels, setLabels] = createSignal<'old' | 'both' | 'new'>('old')
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Show when={labels() !== 'new'}>
                    <Menu.GroupLabel id="old-label">Old</Menu.GroupLabel>
                  </Show>
                  <Show when={labels() !== 'old'}>
                    <Menu.GroupLabel id="new-label">New</Menu.GroupLabel>
                  </Show>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('old-label')

      setLabels('both')
      flush()
      expect(group.getAttribute('aria-labelledby')).toBe('new-label')

      setLabels('new')
      flush()
      expect(group.getAttribute('aria-labelledby')).toBe('new-label')
    })

    it('updates Group aria-labelledby reactively when id prop changes', () => {
      const [labelId, setLabelId] = createSignal('first-id')
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel id={labelId()}>Dynamic</Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const group = screen.getByRole('group')
      expect(group.getAttribute('aria-labelledby')).toBe('first-id')

      setLabelId('second-id')
      flush()
      expect(group.getAttribute('aria-labelledby')).toBe('second-id')
    })
  })

  describe('prop: render', () => {
    it('supports tag string render prop while associating label id with group', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel id="heading-label" render={(p) => <h3 {...p} />}>
                    Section Heading
                  </Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const label = screen.getByText('Section Heading')
      expect(label.tagName).toBe('H3')
      expect(label.id).toBe('heading-label')
      expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('heading-label')
    })

    it('supports render callback prop and preserves group labelling', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel
                    id="custom-fn-label"
                    render={(p) => <span {...p} data-custom="yes" />}
                  >
                    Custom Label
                  </Menu.GroupLabel>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const label = screen.getByText('Custom Label')
      expect(label.tagName).toBe('SPAN')
      expect(label.getAttribute('data-custom')).toBe('yes')
      expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom-fn-label')
    })
  })
})
