import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { OTPField } from '../index'

vi.mock('../utils/otp', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../utils/otp')>()
  return {
    ...actual,
    isAndroidPlatform: () => true,
  }
})

describe('<OTPField.Input /> Android', () => {
  it('commits each change during an IME composition', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <OTPField.Root length={3} validationType="alphanumeric" onValueChange={onValueChange}>
        <OTPField.Input />
        <OTPField.Input />
        <OTPField.Input />
      </OTPField.Root>
    ))
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[0]!.focus()
    flush()

    fireEvent.compositionStart(inputs[0]!)
    fireEvent.change(inputs[0]!, { target: { value: 'a' } })

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenLastCalledWith('a', expect.anything())
    expect(document.activeElement).toBe(inputs[1])

    fireEvent.compositionEnd(inputs[0]!)

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(inputs.map((input) => input.value)).toEqual(['a', '', ''])
  })
})
