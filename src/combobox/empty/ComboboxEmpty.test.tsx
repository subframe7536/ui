import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Empty />', () => {
  it('renders children only when filtered items are empty', () => {
    render(() => (
      <Combobox.Root items={['Apple', 'Banana']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Empty>No matches</Combobox.Empty>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const status = screen.getByRole('status')
    expect(status.textContent).toBe('')

    fireEvent.input(screen.getByRole('combobox'), { target: { value: 'xyz' } })
    expect(status.textContent).toBe('No matches')
  })
})
