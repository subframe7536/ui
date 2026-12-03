import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Fieldset } from '../index'

describe('<Fieldset.Legend />', () => {
  it('supports custom id and reflects it in aria-labelledby', () => {
    render(() => (
      <Fieldset.Root>
        <Fieldset.Legend id="custom-legend">Profile</Fieldset.Legend>
      </Fieldset.Root>
    ))

    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom-legend')
  })

  it('throws when rendered outside Fieldset.Root', () => {
    expect(() => render(() => <Fieldset.Legend>Orphan</Fieldset.Legend>)).toThrow(
      /FieldsetRootContext is missing/,
    )
  })
})
