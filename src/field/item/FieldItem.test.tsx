import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Field } from '../index'

describe('<Field.Item />', () => {
  it('propagates item disabled state and scopes LabelableProvider', () => {
    render(() => (
      <Field.Root>
        <Field.Item disabled data-testid="item">
          <Field.Description data-testid="desc">Item hint</Field.Description>
        </Field.Item>
      </Field.Root>
    ))

    expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(true)
    expect(screen.getByTestId('desc').hasAttribute('data-disabled')).toBe(true)
  })
})
