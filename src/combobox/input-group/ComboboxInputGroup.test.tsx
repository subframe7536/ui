import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.InputGroup />', () => {
  it('focuses the input and opens popup when clicking the group wrapper', () => {
    const { getByTestId, getByRole } = render(() => (
      <Combobox.Root items={['Apple', 'Banana']}>
        <Combobox.InputGroup data-testid="group">
          <Combobox.Input />
          <Combobox.Trigger>Open</Combobox.Trigger>
        </Combobox.InputGroup>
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

    const group = getByTestId('group')
    const input = getByRole('combobox')
    expect(group.hasAttribute('data-placeholder')).toBe(true)

    fireEvent.mouseDown(group)
    expect(document.activeElement).toBe(input)
    expect(group.hasAttribute('data-popup-open')).toBe(true)
  })
})
