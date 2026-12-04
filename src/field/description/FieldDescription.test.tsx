import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Field } from '../index'

describe('<Field.Description />', () => {
  it('registers id in aria-describedby and cleans up on unmount', () => {
    const [show, setShow] = createSignal(true)

    render(() => (
      <Field.Root>
        <Field.Control aria-describedby="ext-desc" />
        <Show when={show()}>
          <Field.Description>Helper</Field.Description>
        </Show>
      </Field.Root>
    ))

    const input = screen.getByRole('textbox')
    const desc = screen.getByText('Helper')
    expect(desc.tagName).toBe('P')
    expect(input.getAttribute('aria-describedby')).toBe(`ext-desc ${desc.id}`)

    setShow(false)
    flush()
    expect(input.getAttribute('aria-describedby')).toBe('ext-desc')
  })
})
