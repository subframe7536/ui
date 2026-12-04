import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Field } from '../index'

describe('<Field.Label />', () => {
  it('associates native <label> with Field.Control via htmlFor/id', () => {
    render(() => (
      <Field.Root>
        <Field.Label data-testid="label">Username</Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label') as HTMLLabelElement
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(label.tagName).toBe('LABEL')
    expect(label.htmlFor).toBe(input.id)
  })

  it('supports nativeLabel={false} with custom element and focuses control on click', () => {
    render(() => (
      <Field.Root>
        <Field.Label nativeLabel={false} render="span" data-testid="label">
          Alias
        </Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(label.tagName).toBe('SPAN')
    expect(label.hasAttribute('for')).toBe(false)

    fireEvent.click(label)
    expect(document.activeElement).toBe(input)
  })
})
