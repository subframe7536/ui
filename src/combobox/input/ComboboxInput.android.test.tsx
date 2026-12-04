import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Input /> (Android IME composition)', () => {
  it('defers value commit until compositionend', () => {
    const onInputValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByRole } = render(() => (
      <Combobox.Root items={['Apple', 'Banana']} onInputValueChange={onInputValueChange}>
        <Combobox.Input />
      </Combobox.Root>
    ))

    const input = getByRole('combobox') as HTMLInputElement
    fireEvent.compositionStart(input, { target: { value: 'a' } })
    fireEvent.input(input, { target: { value: 'ap' } })
    expect(onInputValueChange).not.toHaveBeenCalled()

    fireEvent.compositionEnd(input, { target: { value: 'app' } })
    expect(onInputValueChange).toHaveBeenCalledTimes(1)
    expect(onInputValueChange.mock.calls[0]?.[0]).toBe('app')
  })
})
