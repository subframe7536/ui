import { render } from '@solidjs/testing-library'
import { For } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Chips />', () => {
  it('sets role="toolbar" when chips are selected in multiple mode', () => {
    const { getByTestId } = render(() => (
      <Combobox.Root multiple items={['Apple', 'Banana']} defaultValue={['Apple']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => (
              <For each={values}>{(val) => <Combobox.Chip>{val}</Combobox.Chip>}</For>
            )}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))

    expect(getByTestId('chips').getAttribute('role')).toBe('toolbar')
  })
})
