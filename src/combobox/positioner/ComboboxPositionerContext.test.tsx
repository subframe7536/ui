import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('comboboxPositionerContext', () => {
  it('throws when Combobox.Arrow is rendered outside Combobox.Positioner', () => {
    expect(() =>
      render(() => (
        <Combobox.Root>
          <Combobox.Arrow />
        </Combobox.Root>
      )),
    ).toThrow(/ComboboxPositionerContext/)
  })
})
