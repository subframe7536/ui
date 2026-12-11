import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { Select } from '../index'

describe('<Select.Root /> x <Field.Root /> x <Form />', () => {
  it('inherits Field.Root disabled & name, submits value in Form, and resets on native form.reset()', () => {
    const onFormSubmit = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Form data-testid="form" onFormSubmit={onFormSubmit}>
        <Field.Root name="fruit">
          <Field.Label>Fruit</Field.Label>
          <Select.Root defaultValue="apple">
            <Select.Trigger data-testid="trigger">
              <Select.Value />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.Item value="apple">Apple</Select.Item>
                  <Select.Item value="banana">Banana</Select.Item>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Field.Root>
        <button type="submit">Submit</button>
      </Form>
    ))

    const trigger = screen.getByTestId('trigger')
    expect(trigger.textContent).toContain('apple')

    fireEvent.click(trigger)
    flush()
    fireEvent.click(screen.getByText('Banana'))
    flush()
    expect(trigger.textContent).toContain('banana')

    const form = screen.getByTestId('form') as HTMLFormElement
    fireEvent.submit(form)
    expect(onFormSubmit).toHaveBeenCalledTimes(1)
    expect(onFormSubmit.mock.calls[0]![0]).toEqual({ fruit: 'banana' })

    form.reset()
    flush()
    expect(trigger.textContent).toContain('apple')
  })

  it('disables Select trigger when wrapped in disabled Field.Root', () => {
    render(() => (
      <Field.Root name="role" disabled>
        <Select.Root defaultValue="viewer">
          <Select.Trigger data-testid="trigger">
            <Select.Value />
          </Select.Trigger>
        </Select.Root>
      </Field.Root>
    ))

    const trigger = screen.getByTestId('trigger') as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
  })

  it('labels the trigger with Field.Label', () => {
    render(() => (
      <Field.Root>
        <Field.Label>Fruit</Field.Label>
        <Select.Root>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
        </Select.Root>
      </Field.Root>
    ))

    expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeTruthy()
  })

  it('prefers Field.Label over Select.Label and an explicit aria-labelledby over both', () => {
    render(() => (
      <>
        <span id="explicit">Explicit</span>
        <Field.Root>
          <Field.Label>Field label</Field.Label>
          <Select.Root>
            <Select.Label>Select label</Select.Label>
            <Select.Trigger data-testid="a">
              <Select.Value />
            </Select.Trigger>
          </Select.Root>
        </Field.Root>
        <Field.Root>
          <Field.Label>Other</Field.Label>
          <Select.Root>
            <Select.Trigger data-testid="b" aria-labelledby="explicit">
              <Select.Value />
            </Select.Trigger>
          </Select.Root>
        </Field.Root>
      </>
    ))

    expect(screen.getByRole('combobox', { name: 'Field label' })).toBe(screen.getByTestId('a'))
    expect(screen.getByRole('combobox', { name: 'Explicit' })).toBe(screen.getByTestId('b'))
  })
})
