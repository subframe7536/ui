import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Input /> (Gecko keyDown during composition)', () => {
  it('ignores Enter and ArrowDown while isComposing is true', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByRole } = render(() => (
      <Combobox.Root items={['Apple', 'Banana']} defaultOpen onValueChange={onValueChange}>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const input = getByRole('combobox')
    fireEvent.keyDown(input, { key: 'ArrowDown', isComposing: true })
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
