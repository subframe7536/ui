import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('ComboboxGroupContext', () => {
  it('throws when Combobox.GroupLabel is rendered outside Combobox.Group', () => {
    expect(() =>
      render(() => (
        <Combobox.Root>
          <Combobox.GroupLabel>Orphan</Combobox.GroupLabel>
        </Combobox.Root>
      )),
    ).toThrow(/ComboboxGroupContext/)
  })
})
