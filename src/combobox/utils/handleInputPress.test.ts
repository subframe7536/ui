import { describe, expect, it, vi } from 'vitest'

import { handleInputPress } from './handleInputPress'

describe('handleInputPress', () => {
  it('focuses input and opens popup when clicking non-interactive area', () => {
    const focus = vi.fn<(...args: Array<any>) => any>()
    const setOpen = vi.fn<(...args: Array<any>) => any>()
    const container = document.createElement('div')
    const ctx = {
      inputElement: () => ({ focus }) as unknown as HTMLInputElement,
      openOnInputClick: () => true,
      setOpen,
    } as any

    const event = new MouseEvent('mousedown', { cancelable: true })
    Object.defineProperty(event, 'currentTarget', { value: container })
    Object.defineProperty(event, 'target', { value: container })

    handleInputPress(event, ctx, false)
    expect(event.defaultPrevented).toBe(true)
    expect(focus).toHaveBeenCalledTimes(1)
    expect(setOpen).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'input-press' }))
  })
})
