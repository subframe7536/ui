import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Form } from '../../form'
import type { FormErrors } from '../../form'
import { Field } from '../index'

describe('<Field.Error />', () => {
  it('renders Form errors and supports match and forceShow', () => {
    const [errors, setErrors] = createSignal<FormErrors>({
      username: ['Reserved', 'Too short'],
    })

    render(() => (
      <Form errors={errors()}>
        <Field.Root name="username">
          <Field.Control />
          <Field.Error data-testid="err" />
          <Field.Error forceShow>Always shown</Field.Error>
        </Field.Root>
      </Form>
    ))

    expect(screen.getByTestId('err').querySelectorAll('li')).toHaveLength(2)
    expect(screen.getByText('Always shown')).toBeTruthy()

    setErrors({ username: 'Taken' })
    flush()
    expect(screen.getByTestId('err').textContent).toBe('Taken')
  })
})
