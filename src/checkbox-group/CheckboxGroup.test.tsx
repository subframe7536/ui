import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from '../checkbox'
import { Field } from '../field'
import { Form } from '../form'

import { CheckboxGroup, CheckboxGroupDataAttributes } from './index'

describe('<CheckboxGroup />', () => {
  it('manages uncontrolled defaultValue and calls onValueChange', () => {
    const handleValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <CheckboxGroup defaultValue={['a']} onValueChange={handleValueChange}>
        <Checkbox.Root value="a" aria-label="A" />
        <Checkbox.Root value="b" aria-label="B" />
      </CheckboxGroup>
    ))

    const boxA = screen.getByRole('checkbox', { name: 'A' })
    const boxB = screen.getByRole('checkbox', { name: 'B' })
    expect(boxA.getAttribute('aria-checked')).toBe('true')
    expect(boxB.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(boxB)
    expect(boxB.getAttribute('aria-checked')).toBe('true')
    expect(handleValueChange).toHaveBeenCalledTimes(1)
    expect(handleValueChange.mock.calls[0]![0]).toEqual(['a', 'b'])
  })

  it('supports controlled value and cancel()', () => {
    function Controlled() {
      const [val, setVal] = createSignal<Array<string>>(['a'])
      return (
        <CheckboxGroup
          value={val()}
          onValueChange={(next, details) => {
            if (next.length === 0) {
              details.cancel()
              return
            }
            setVal(next)
          }}
        >
          <Checkbox.Root value="a" aria-label="A" />
          <Checkbox.Root value="b" aria-label="B" />
        </CheckboxGroup>
      )
    }

    render(() => <Controlled />)
    const boxA = screen.getByRole('checkbox', { name: 'A' })
    const boxB = screen.getByRole('checkbox', { name: 'B' })

    fireEvent.click(boxA)
    expect(boxA.getAttribute('aria-checked')).toBe('true')

    fireEvent.click(boxB)
    expect(boxB.getAttribute('aria-checked')).toBe('true')
  })

  it('coordinates parent checkbox (mixed -> on -> off -> mixed) and aria-controls', () => {
    render(() => (
      <CheckboxGroup defaultValue={['a']} allValues={['a', 'b']}>
        <Checkbox.Root parent aria-label="All" />
        <Checkbox.Root id="opt-a" value="a" aria-label="A" />
        <Checkbox.Root id="opt-b" value="b" aria-label="B" />
      </CheckboxGroup>
    ))

    const parent = screen.getByRole('checkbox', { name: 'All' })
    const boxA = screen.getByRole('checkbox', { name: 'A' })
    const boxB = screen.getByRole('checkbox', { name: 'B' })

    expect(parent.getAttribute('aria-checked')).toBe('mixed')
    expect(parent.getAttribute('aria-controls')).toBe('opt-a opt-b')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('true')
    expect(boxA.getAttribute('aria-checked')).toBe('true')
    expect(boxB.getAttribute('aria-checked')).toBe('true')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('false')
    expect(boxA.getAttribute('aria-checked')).toBe('false')
    expect(boxB.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('mixed')
    expect(boxA.getAttribute('aria-checked')).toBe('true')
    expect(boxB.getAttribute('aria-checked')).toBe('false')
  })

  it('propagates disabled state and resets inside a Form', () => {
    render(() => (
      <Form data-testid="form">
        <Field.Root name="fruits">
          <CheckboxGroup defaultValue={['apple']} disabled={false}>
            <Checkbox.Root value="apple" aria-label="Apple" />
            <Checkbox.Root value="pear" aria-label="Pear" />
          </CheckboxGroup>
        </Field.Root>
        <CheckboxGroup disabled data-testid="disabled-group">
          <Checkbox.Root value="x" aria-label="X" />
        </CheckboxGroup>
      </Form>
    ))

    const disabledGroup = screen.getByTestId('disabled-group')
    expect(disabledGroup.hasAttribute(CheckboxGroupDataAttributes.disabled)).toBe(true)
    expect(screen.getByRole('checkbox', { name: 'X' }).getAttribute('aria-disabled')).toBe('true')

    const pear = screen.getByRole('checkbox', { name: 'Pear' })
    fireEvent.click(pear)
    expect(pear.getAttribute('aria-checked')).toBe('true')
    ;(screen.getByTestId('form') as HTMLFormElement).reset()
    flush()
    expect(pear.getAttribute('aria-checked')).toBe('false')
  })
})
