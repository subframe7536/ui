import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('ComboboxItemContext', () => {
  it('throws when Combobox.ItemIndicator is rendered outside Combobox.Item', () => {
    expect(() =>
      render(() => (
        <Combobox.Root>
          <Combobox.ItemIndicator />
        </Combobox.Root>
      )),
    ).toThrow(/ComboboxItemContext/)
  })
})
