import { createRoot, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { createLogicalCollection } from './collection'
import type { LogicalCollection } from './collection'

interface DemoItem {
  id: string
  label: string
  disabled?: boolean
}

describe('createLogicalCollection', () => {
  it('separates logical items from mounted DOM registrations', () => {
    let dispose!: () => void
    let collection!: LogicalCollection<DemoItem>

    createRoot((d) => {
      dispose = d
      const itemsList: Array<DemoItem> = [
        { id: 'a', label: 'Apple' },
        { id: 'b', label: 'Banana', disabled: true },
        { id: 'c', label: 'Cherry' },
        { id: 'd', label: 'Date' },
        { id: 'e', label: 'Elderberry' },
      ]

      collection = createLogicalCollection({
        items: () => itemsList,
        isItemDisabled: (item) => Boolean(item.disabled),
        getItemText: (item) => item.label,
      })
    })

    // Only index 2 is mounted in the DOM (simulating a virtualized window).
    const el = document.createElement('div')
    const unregister = collection.registerMounted(2, {
      id: 'opt-2',
      element: () => el,
    })
    flush()

    expect(collection.count()).toBe(5)
    expect(collection.mountedCount()).toBe(1)
    expect(collection.getMountedIdAt(2)).toBe('opt-2')
    expect(collection.getMountedElementAt(2)).toBe(el)
    expect(collection.getMountedIdAt(4)).toBeUndefined()

    // Logical navigation crosses unmounted items and skips logically disabled index 1.
    expect(collection.getFirstEnabledIndex()).toBe(0)
    expect(collection.getLastEnabledIndex()).toBe(4)
    expect(collection.getNextEnabledIndex(0, 'next')).toBe(2)
    expect(collection.getNextEnabledIndex(2, 'prev')).toBe(0)
    expect(collection.getNextEnabledIndex(4, 'next', { loop: false })).toBe(-1)
    expect(collection.getNextEnabledIndex(4, 'next', { loop: true })).toBe(0)
    expect(collection.getNextEnabledIndex(0, 'prev', { loop: true })).toBe(4)

    // Page-step navigation jumps across unmounted items cleanly.
    expect(collection.getNextEnabledIndex(0, 'next', { step: 3 })).toBe(3)
    expect(collection.getNextEnabledIndex(3, 'next', { step: 5, loop: false })).toBe(4)

    // Logical typeahead finds unmounted items and skips disabled ones.
    expect(collection.findTypeaheadIndex('el')).toBe(4)
    expect(collection.findTypeaheadIndex('ba')).toBe(-1)
    expect(collection.findTypeaheadIndex('ch', 0)).toBe(2)

    // ARIA position metadata reflects logical index and full logical set size.
    expect(collection.getItemAriaPosition(2)).toEqual({
      'aria-posinset': 3,
      'aria-setsize': 5,
    })
    expect(collection.getItemAriaPosition(99)).toBeUndefined()

    // Unregistering cleans up mounted registration and increments mountedVersion.
    const vBefore = collection.mountedVersion()
    unregister()
    flush()
    expect(collection.mountedCount()).toBe(0)
    expect(collection.getMountedIdAt(2)).toBeUndefined()
    expect(collection.mountedVersion()).toBe(vBefore + 1)

    dispose()
  })

  it('honors mounted disabled accessor in addition to logical isItemDisabled', () => {
    let dispose!: () => void
    let collection!: LogicalCollection<string>
    let setMountedDisabled!: (v: boolean) => void

    createRoot((d) => {
      dispose = d
      const itemsList = ['One', 'Two', 'Three']
      const [mountedDisabled, setDisabled] = createSignal(true)
      setMountedDisabled = setDisabled

      collection = createLogicalCollection({
        items: () => itemsList,
      })

      collection.registerMounted(1, {
        id: 'opt-1',
        element: () => null,
        disabled: mountedDisabled,
      })
    })
    flush()

    expect(collection.isIndexDisabled(1)).toBe(true)
    expect(collection.getNextEnabledIndex(0, 'next')).toBe(2)

    setMountedDisabled(false)
    flush()
    expect(collection.isIndexDisabled(1)).toBe(false)
    expect(collection.getNextEnabledIndex(0, 'next')).toBe(1)

    dispose()
  })
})
