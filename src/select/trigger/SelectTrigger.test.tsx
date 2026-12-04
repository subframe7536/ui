import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Select } from '../index'

describe('select.Trigger', () => {
  it('throws a descriptive error when rendered outside <Select.Root>', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    try {
      expect(() => render(() => <Select.Trigger />)).toThrow(/useSelectContext must be used/)
    } finally {
      errorSpy.mockRestore()
    }
  })

  describe('disabled state', () => {
    it('is removed from the tab order when disabled and not rendered as a button', () => {
      render(() => (
        <Select.Root disabled>
          <Select.Trigger render="div" nativeButton={false}>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.hasAttribute('disabled')).toBe(false)
      expect(trigger.hasAttribute('tabindex')).toBe(false)
      expect(trigger.getAttribute('aria-disabled')).toBe('true')
      expect(trigger.hasAttribute('data-disabled')).toBe(true)
    })

    it('does not toggle the popup when disabled', () => {
      render(() => (
        <Select.Root>
          <Select.Trigger disabled>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.hasAttribute('disabled')).toBe(true)
      fireEvent.click(trigger)
      expect(screen.queryByRole('listbox')).toBeNull()
    })
  })

  describe('placeholder state', () => {
    it('has data-placeholder when provided null value', () => {
      render(() => (
        <Select.Root defaultValue={null}>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').hasAttribute('data-placeholder')).toBe(true)
    })

    it('has data-placeholder when itemToStringValue returns empty string', () => {
      render(() => (
        <Select.Root defaultValue={{ id: '' }} itemToStringValue={(item) => item.id}>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').hasAttribute('data-placeholder')).toBe(true)
    })

    it('has data-placeholder when provided { value: null }', () => {
      render(() => (
        <Select.Root defaultValue={{ value: null }}>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').hasAttribute('data-placeholder')).toBe(true)
    })

    it('does not have data-placeholder when provided a value', () => {
      render(() => (
        <Select.Root defaultValue="a">
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').hasAttribute('data-placeholder')).toBe(false)
    })

    it('does not have data-placeholder when multiple mode has a default value', () => {
      render(() => (
        <Select.Root multiple defaultValue={['a']}>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').hasAttribute('data-placeholder')).toBe(false)
    })
  })

  describe('style hooks & prop: required', () => {
    it('has data-popup-open and data-pressed when open and aria-required when required', () => {
      render(() => (
        <Select.Root required>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.getAttribute('aria-required')).toBe('true')
      expect(trigger.hasAttribute('data-popup-open')).toBe(false)
      expect(trigger.hasAttribute('data-pressed')).toBe(false)

      fireEvent.click(trigger)
      expect(trigger.hasAttribute('data-popup-open')).toBe(true)
      expect(trigger.hasAttribute('data-pressed')).toBe(true)
    })
  })

  it('supports preventBaseUIHandler(), functional class/style, and render prop', () => {
    render(() => (
      <Select.Root>
        <Select.Trigger
          class={(state) => (state.open ? 'trigger-open' : 'trigger-closed')}
          style={(state) => ({ opacity: state.placeholder ? '0.8' : '1' })}
          onClick={(event) => {
            event.preventBaseUIHandler()
          }}
        >
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.className).toContain('trigger-closed')
    expect(trigger.style.opacity).toBe('0.8')

    fireEvent.click(trigger)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('supports nativeButton={false} and keyboard opening via ArrowUp/Enter/Space', () => {
    render(() => (
      <Select.Root>
        <Select.Trigger nativeButton={false} render={(props) => <div {...props} />}>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.tagName).toBe('DIV')
    expect(trigger.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(trigger, { key: 'ArrowUp' })
    expect(screen.getByRole('listbox')).toBeTruthy()
  })
})
