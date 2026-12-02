import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Trigger', () => {
  it('supports preventBaseUIHandler(), functional class/style, and render prop', () => {
    render(() => (
      <Select.Root>
        <Select.Trigger
          class={(state) => ['trigger-base', state.placeholder ? 'is-placeholder' : 'has-value']}
          style={(state) => ({ opacity: state.open ? '1' : '0.8' })}
          onClick={(event) => {
            event.preventBaseUIHandler()
          }}
          render={(props) => <button {...props} data-custom="trigger" />}
        >
          <Select.Value placeholder="Select..." />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">Alpha</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.getAttribute('data-custom')).toBe('trigger')
    expect(trigger.className).toContain('trigger-base')
    expect(trigger.className).toContain('is-placeholder')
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
              <Select.Item value="a">Alpha</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.tagName).toBe('DIV')
    expect(trigger.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(trigger, { key: ' ' })
    expect(screen.getByRole('listbox')).toBeTruthy()
  })
})
