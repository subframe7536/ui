import { fireEvent, render } from '@solidjs/testing-library'
import { For } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.ChipRemove />', () => {
  it('removes the corresponding chip with reason chip-remove-press', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByRole } = render(() => (
      <Combobox.Root
        multiple
        items={['Apple', 'Banana']}
        defaultValue={['Apple', 'Banana']}
        onValueChange={onValueChange}
      >
        <Combobox.Chips>
          <Combobox.Value>
            {(values: Array<string>) => (
              <For each={values}>
                {(val) => (
                  <Combobox.Chip>
                    {val}
                    <Combobox.ChipRemove aria-label={`Remove ${val}`}>×</Combobox.ChipRemove>
                  </Combobox.Chip>
                )}
              </For>
            )}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))

    fireEvent.click(getByRole('button', { name: 'Remove Apple' }))
    expect(onValueChange).toHaveBeenCalledWith(
      ['Banana'],
      expect.objectContaining({ reason: 'chip-remove-press' }),
    )
  })
})
