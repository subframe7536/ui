import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Field } from '../../field'
import { Combobox } from '../index'

describe('<Combobox.Label />', () => {
  it('reflects field validity attributes and prevents text selection on double click', () => {
    render(() => (
      <Field.Root invalid>
        <Combobox.Root items={['Apple']}>
          <Combobox.Label data-testid="label">Fruit</Combobox.Label>
          <Combobox.Input />
        </Combobox.Root>
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    expect(label.hasAttribute('data-invalid')).toBe(true)

    const doubleClick = new MouseEvent('mousedown', { detail: 2, bubbles: true, cancelable: true })
    label.dispatchEvent(doubleClick)
    expect(doubleClick.defaultPrevented).toBe(true)
  })

  it('links label id to input via aria-labelledby and focuses input on click', () => {
    render(() => (
      <Combobox.Root items={['Apple']}>
        <Combobox.Label>Fruit</Combobox.Label>
        <Combobox.Input />
      </Combobox.Root>
    ))
    flush()

    const label = screen.getByText('Fruit')
    const input = screen.getByRole('combobox')
    expect(input.getAttribute('aria-labelledby')).toBe(label.id)

    fireEvent.click(label)
    flush()
    expect(document.activeElement).toBe(input)
  })

  it('focuses trigger on click when input is inside popup and respects disabled state', () => {
    const [disabled, setDisabled] = createSignal(false)
    render(() => (
      <Combobox.Root items={['Apple']} disabled={disabled()}>
        <Combobox.Label>Fruit</Combobox.Label>
        <Combobox.Trigger data-testid="trigger">Select</Combobox.Trigger>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Input />
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const label = screen.getByText('Fruit')
    const trigger = screen.getByTestId('trigger')
    expect(trigger.getAttribute('aria-labelledby')).toBe(label.id)

    fireEvent.click(label)
    flush()
    expect(document.activeElement).toBe(trigger)

    trigger.blur()
    setDisabled(true)
    flush()

    fireEvent.click(label)
    flush()
    expect(document.activeElement).not.toBe(trigger)
  })

  it('clears label id from context when unmounted', () => {
    const [showLabel, setShowLabel] = createSignal(true)
    render(() => (
      <Combobox.Root items={['Apple']}>
        <Show when={showLabel()}>
          <Combobox.Label id="fruit-label">Fruit</Combobox.Label>
        </Show>
        <Combobox.Input />
      </Combobox.Root>
    ))
    flush()

    const input = screen.getByRole('combobox')
    expect(input.getAttribute('aria-labelledby')).toBe('fruit-label')

    setShowLabel(false)
    flush()
    expect(input.getAttribute('aria-labelledby')).toBeNull()
  })

  describe('prop: render', () => {
    it('supports custom render function with state and custom id', () => {
      render(() => (
        <Combobox.Root items={['Apple']} disabled>
          <Combobox.Label
            id="custom-label"
            render={(props, state) => (
              <span {...props} data-disabled-state={String(state.disabled)} />
            )}
          >
            Fruit
          </Combobox.Label>
          <Combobox.Input />
        </Combobox.Root>
      ))
      flush()

      const label = screen.getByText('Fruit')
      expect(label.tagName).toBe('SPAN')
      expect(label.id).toBe('custom-label')
      expect(label.getAttribute('data-disabled-state')).toBe('true')
      expect(screen.getByRole('combobox').getAttribute('aria-labelledby')).toBe('custom-label')
    })

    it('supports intrinsic tag string render prop', () => {
      render(() => (
        <Combobox.Root items={['Apple']}>
          <Combobox.Label render={(p) => <div {...p} />} id="div-label">
            Fruit
          </Combobox.Label>
          <Combobox.Input />
        </Combobox.Root>
      ))
      flush()

      const label = screen.getByText('Fruit')
      expect(label.tagName).toBe('DIV')
      expect(label.id).toBe('div-label')
      expect(screen.getByRole('combobox').getAttribute('aria-labelledby')).toBe('div-label')
    })
  })
})
