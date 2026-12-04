import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Clear />', () => {
  it('clears the selected value and input value when clicked', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByRole, queryByRole } = render(() => (
      <Combobox.Root items={['Apple', 'Banana']} defaultValue="Apple" onValueChange={onValueChange}>
        <Combobox.Input />
        <Combobox.Clear aria-label="Clear">X</Combobox.Clear>
      </Combobox.Root>
    ))

    const input = getByRole('combobox') as HTMLInputElement
    expect(input.value).toBe('Apple')

    const clearBtn = getByRole('button', { name: 'Clear' })
    expect(clearBtn.hasAttribute('data-visible')).toBe(true)

    fireEvent.click(clearBtn)
    expect(onValueChange).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: 'clear-press' }),
    )
    expect(input.value).toBe('')
    expect(queryByRole('button', { name: 'Clear' })).toBeNull()
  })
})
