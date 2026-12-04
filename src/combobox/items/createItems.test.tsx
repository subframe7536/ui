import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

interface User {
  id: string
  name: string
}

describe('combobox.createItems', () => {
  it('derives values and labels from a collection of objects', () => {
    const users: Array<User> = [
      { id: 'u1', name: 'Alice' },
      { id: 'u2', name: 'Bob' },
    ]
    const collection = Combobox.createItems(users, {
      getValue: (u) => u.id,
      getLabel: (u) => u.name,
    })

    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root items={collection} defaultValue="u1" defaultOpen onValueChange={onValueChange}>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(user: User) => <Combobox.Item value={user.id}>{user.name}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.value).toBe('Alice')

    fireEvent.click(screen.getByRole('option', { name: 'Bob' }))
    expect(onValueChange).toHaveBeenCalledWith(
      'u2',
      expect.objectContaining({ reason: 'item-press' }),
    )
    expect(input.value).toBe('Bob')
  })
})
