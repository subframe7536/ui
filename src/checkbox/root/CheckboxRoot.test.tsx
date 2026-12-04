import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { REASONS } from '../../internals/reasons'
import { Checkbox, CheckboxRootDataAttributes } from '../index'

describe('<Checkbox.Root />', () => {
  it('toggles uncontrolled state via click and Space, while Enter does not toggle', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Checkbox.Root aria-label="Accept terms" onCheckedChange={onCheckedChange}>
        <Checkbox.Indicator data-testid="indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(box.tagName).toBe('SPAN')
    expect(box.getAttribute('aria-checked')).toBe('false')
    expect(box.hasAttribute(CheckboxRootDataAttributes.unchecked)).toBe(true)
    expect(screen.queryByTestId('indicator')).toBeNull()

    fireEvent.click(box)
    expect(box.getAttribute('aria-checked')).toBe('true')
    expect(box.hasAttribute(CheckboxRootDataAttributes.checked)).toBe(true)
    expect(screen.getByTestId('indicator')).toBeTruthy()
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true)
    expect(onCheckedChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.none)

    // Enter must not toggle a checkbox
    fireEvent.keyDown(box, { key: 'Enter' })
    expect(box.getAttribute('aria-checked')).toBe('true')

    // Space toggles via button behavior
    fireEvent.keyDown(box, { key: ' ' })
    fireEvent.keyUp(box, { key: ' ' })
    expect(box.getAttribute('aria-checked')).toBe('false')
  })

  it('supports controlled mode, indeterminate state, and cancelable onCheckedChange', () => {
    const [checked, setChecked] = createSignal(false)
    const [indeterminate, setIndeterminate] = createSignal(true)
    let cancelNext = true

    render(() => (
      <Checkbox.Root
        aria-label="Select"
        checked={checked()}
        indeterminate={indeterminate()}
        onCheckedChange={(next, details) => {
          if (cancelNext) {
            details.cancel()
            return
          }
          setIndeterminate(false)
          setChecked(next)
        }}
      >
        <Checkbox.Indicator data-testid="indicator" />
      </Checkbox.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Select' })
    expect(box.getAttribute('aria-checked')).toBe('mixed')
    expect(box.hasAttribute(CheckboxRootDataAttributes.indeterminate)).toBe(true)
    expect(screen.getByTestId('indicator')).toBeTruthy()

    fireEvent.click(box)
    expect(box.getAttribute('aria-checked')).toBe('mixed')

    cancelNext = false
    fireEvent.click(box)
    flush()
    expect(box.getAttribute('aria-checked')).toBe('true')
    expect(box.hasAttribute(CheckboxRootDataAttributes.indeterminate)).toBe(false)
  })

  it('submits name/value/uncheckedValue and resets via native form', () => {
    const { container } = render(() => (
      <form>
        <Checkbox.Root name="newsletter" value="subscribed" uncheckedValue="unsubscribed" />
      </form>
    ))

    const formEl = container.querySelector('form')!
    const box = screen.getByRole('checkbox')

    expect(new FormData(formEl).get('newsletter')).toBe('unsubscribed')

    fireEvent.click(box)
    flush()
    expect(new FormData(formEl).get('newsletter')).toBe('subscribed')

    formEl.reset()
    flush()
    expect(box.getAttribute('aria-checked')).toBe('false')
    expect(new FormData(formEl).get('newsletter')).toBe('unsubscribed')
  })

  it('integrates with Field.Root and respects disabled/readOnly/required', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Form>
        <Field.Root name="terms">
          <Field.Label>Agree to terms</Field.Label>
          <Checkbox.Root required>
            <Checkbox.Indicator />
          </Checkbox.Root>
        </Field.Root>
        <Checkbox.Root disabled aria-label="Disabled" onCheckedChange={onCheckedChange} />
        <Checkbox.Root readOnly aria-label="Readonly" onCheckedChange={onCheckedChange} />
      </Form>
    ))

    const terms = screen.getByRole('checkbox', { name: 'Agree to terms' })
    expect(terms.getAttribute('aria-required')).toBe('true')
    fireEvent.focus(terms)
    expect(terms.hasAttribute(CheckboxRootDataAttributes.focused)).toBe(true)
    fireEvent.click(terms)
    flush()
    expect(terms.hasAttribute(CheckboxRootDataAttributes.filled)).toBe(true)
    expect(terms.hasAttribute(CheckboxRootDataAttributes.dirty)).toBe(true)
    fireEvent.blur(terms)
    expect(terms.hasAttribute(CheckboxRootDataAttributes.touched)).toBe(true)

    fireEvent.click(screen.getByRole('checkbox', { name: 'Disabled' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Readonly' }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
