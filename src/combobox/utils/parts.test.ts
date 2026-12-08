import { describe, expect, it, vi } from 'vitest'

import type { ComboboxRootContextValue } from '../root/ComboboxRootContext'

import { clickHighlightedItem, getChipNavigationKeys, getIndexAfterChipRemoval } from './parts'

describe('combobox part utils', () => {
  it('returns direction-aware chip navigation keys', () => {
    expect(getChipNavigationKeys('ltr')).toEqual(['ArrowLeft', 'ArrowRight'])
    expect(getChipNavigationKeys('rtl')).toEqual(['ArrowRight', 'ArrowLeft'])
  })

  it('computes next chip index after removal', () => {
    expect(getIndexAfterChipRemoval(0, 1)).toBeUndefined()
    expect(getIndexAfterChipRemoval(0, 3)).toBe(0)
    expect(getIndexAfterChipRemoval(2, 3)).toBe(1)
  })

  it('does nothing when the highlighted item is not rendered', () => {
    const nativeEvent = new KeyboardEvent('keydown', { key: 'Enter' })
    let selectionEvent: MouseEvent | PointerEvent | KeyboardEvent | null = null
    const ctx = {
      items: () => [],
      getSelectionEvent: () => selectionEvent,
      setSelectionEvent: (event: MouseEvent | PointerEvent | KeyboardEvent | null) => {
        selectionEvent = event
      },
    } as unknown as ComboboxRootContextValue

    clickHighlightedItem(ctx, 1, nativeEvent)

    expect(selectionEvent).toBeNull()
  })

  it('clicks the rendered highlighted item with the originating event', () => {
    const click = vi.fn<() => void>()
    const nativeEvent = new KeyboardEvent('keydown', { key: 'Enter' })
    let selectionEventAtClick: Event | null = null
    let selectionEvent: MouseEvent | PointerEvent | KeyboardEvent | null = null
    const ctx = {
      items: () => [{ element: () => ({ click }) }],
      getSelectionEvent: () => selectionEvent,
      setSelectionEvent: (event: MouseEvent | PointerEvent | KeyboardEvent | null) => {
        selectionEvent = event
      },
    } as unknown as ComboboxRootContextValue
    click.mockImplementation(() => {
      selectionEventAtClick = ctx.getSelectionEvent()
    })

    clickHighlightedItem(ctx, 0, nativeEvent)

    expect(click).toHaveBeenCalledOnce()
    expect(selectionEventAtClick).toBe(nativeEvent)
    expect(selectionEvent).toBeNull()
  })
})
