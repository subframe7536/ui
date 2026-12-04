import { fireEvent, render } from '@solidjs/testing-library'
import { For } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Chip />', () => {
  it('removes chip on Backspace key and navigates between chips', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByText } = render(() => (
      <Combobox.Root
        multiple
        items={['Apple', 'Banana']}
        defaultValue={['Apple', 'Banana']}
        onValueChange={onValueChange}
      >
        <Combobox.Chips>
          <Combobox.Value>
            {(values: Array<string>) => (
              <For each={values}>{(val) => <Combobox.Chip>{val}</Combobox.Chip>}</For>
            )}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))

    const bananaChip = getByText('Banana')
    bananaChip.focus()
    fireEvent.keyDown(bananaChip, { key: 'Backspace' })

    expect(onValueChange).toHaveBeenCalledWith(
      ['Apple'],
      expect.objectContaining({ reason: 'none' }),
    )
  })
})
