import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Status /> (iOS live region updates)', () => {
  it('keeps the status container mounted while updating text content', () => {
    const [message, setMessage] = createSignal('')
    const { getByRole } = render(() => (
      <Combobox.Root>
        <Combobox.Status>{message()}</Combobox.Status>
      </Combobox.Root>
    ))

    const status = getByRole('status')
    expect(status.textContent).toBe('')
    setMessage('Loading...')
    flush()
    expect(status.textContent).toBe('Loading...')
  })
})
