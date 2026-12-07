import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Group />', () => {
  it('renders a div with role="group" and state data attributes', () => {
    render(() => (
      <NumberField.Root defaultValue={5} disabled readOnly required>
        <NumberField.Group data-testid="group">
          <NumberField.Decrement>-</NumberField.Decrement>
          <NumberField.Input />
          <NumberField.Increment>+</NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    ))

    const group = screen.getByTestId('group')
    expect(group.tagName).toBe('DIV')
    expect(group.getAttribute('role')).toBe('group')
    expect(group.getAttribute('data-disabled')).toBe('')
    expect(group.getAttribute('data-readonly')).toBe('')
    expect(group.getAttribute('data-required')).toBe('')
  })

  it('supports function class, style, and render props', () => {
    render(() => (
      <NumberField.Root defaultValue={10}>
        <NumberField.Group
          data-testid="group"
          render={(p) => <section {...p} />}
          class={(state) => (state.value === 10 ? 'ten' : 'other')}
          style={(state) => ({ opacity: state.disabled ? '0.5' : '1' })}
        >
          <NumberField.Input />
        </NumberField.Group>
      </NumberField.Root>
    ))

    const group = screen.getByTestId('group')
    expect(group.tagName).toBe('SECTION')
    expect(group.classList.contains('ten')).toBe(true)
    expect(group.style.opacity).toBe('1')
  })
})
