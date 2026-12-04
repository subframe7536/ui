import { describe, expect, it } from 'vitest'

import {
  compareItemEquality,
  defaultItemEquality,
  findItemIndex,
  findSelectionIndex,
  isSelectedValueDirty,
  itemHasValue,
  removeItem,
  resolveSelectedIndex,
  selectedValueIncludes,
  serializeValue,
  stringifyAsLabel,
  stringifyAsValue,
} from './item-equality'

describe('findSelectionIndex', () => {
  const items = ['a', 'b', 'c']

  it('anchors to the first selected item in rendered order, not value order', () => {
    expect(findSelectionIndex(items, ['c', 'b'], defaultItemEquality, true)).toBe(1)
    expect(findSelectionIndex(items, ['b', 'c'], defaultItemEquality, true)).toBe(1)
  })

  it('returns null when nothing in the value array is rendered', () => {
    expect(findSelectionIndex(items, [], defaultItemEquality, true)).toBe(null)
    expect(findSelectionIndex(items, ['d'], defaultItemEquality, true)).toBe(null)
  })

  it('treats an array as a single value outside multiple mode', () => {
    const arrayValue = ['x', 'y']
    const comparer = (itemValue: unknown, selectedValue: unknown) =>
      JSON.stringify(itemValue) === JSON.stringify(selectedValue)

    expect(
      findSelectionIndex<string | Array<string>, Array<string>>(
        ['a', arrayValue],
        arrayValue,
        comparer,
        false,
      ),
    ).toBe(1)
  })

  it('anchors to the first selected item with a custom comparer', () => {
    const comparer = (itemValue: string, selectedValue: string) =>
      itemValue.toLowerCase() === selectedValue.toLowerCase()

    expect(findSelectionIndex(items, ['C', 'B'], comparer, true)).toBe(1)
    expect(findSelectionIndex(items, ['D'], comparer, true)).toBe(null)
  })

  it('reads the selected values once instead of rescanning them for every item', () => {
    // Nothing rendered is selected, so a nested scan would visit every pair.
    const itemValues = Array.from({ length: 200 }, (_, i) => `item-${i}`)

    let reads = 0
    const selectedValues = new Proxy(
      Array.from({ length: 100 }, (_, i) => `filtered-out-${i}`),
      {
        get(target, key, receiver) {
          if (typeof key === 'string' && String(Number(key)) === key) {
            reads += 1
          }
          return Reflect.get(target, key, receiver)
        },
      },
    )

    expect(findSelectionIndex(itemValues, selectedValues, defaultItemEquality, true)).toBe(null)
    expect(reads).toBeLessThanOrEqual(itemValues.length + selectedValues.length)
  })

  it('keeps `+0` and `-0` distinct, like `Object.is`', () => {
    expect(findSelectionIndex([-0], [0], defaultItemEquality, true)).toBe(null)
    expect(findSelectionIndex([0], [-0], defaultItemEquality, true)).toBe(null)
    expect(findSelectionIndex([-0], [-0], defaultItemEquality, true)).toBe(0)
    expect(findSelectionIndex([1, 0], [2, 0], defaultItemEquality, true)).toBe(1)
    expect(findSelectionIndex([1, -0], [2, 0], defaultItemEquality, true)).toBe(null)
    expect(findSelectionIndex([1, -0], [2, -0], defaultItemEquality, true)).toBe(1)
  })

  it('matches `NaN` and `null` against themselves', () => {
    expect(findSelectionIndex([1, Number.NaN], [Number.NaN], defaultItemEquality, true)).toBe(1)
    expect(findSelectionIndex(['a', null], [null], defaultItemEquality, true)).toBe(1)
  })

  it('never matches an `undefined` item or an `undefined` selected value', () => {
    expect(findSelectionIndex([undefined, 'b'], [undefined, 'b'], defaultItemEquality, true)).toBe(
      1,
    )
    expect(findSelectionIndex([undefined], [undefined], defaultItemEquality, true)).toBe(null)
  })

  it('never matches a hole left by an unmounted item', () => {
    const sparseItems: Array<string> = []
    sparseItems[2] = 'c'
    const sparseSelection: Array<string> = []
    sparseSelection[1] = 'c'

    expect(findSelectionIndex(sparseItems, sparseSelection, defaultItemEquality, true)).toBe(2)
    expect(findSelectionIndex(sparseItems, [], defaultItemEquality, true)).toBe(null)
  })
})

describe('resolveSelectedIndex', () => {
  const registry = ['a', 'b', 'c']

  function resolve(index: number, selectedValues: Array<string>, currentIndex: number | null) {
    return resolveSelectedIndex(
      index,
      registry[index] as string,
      registry,
      selectedValues,
      defaultItemEquality,
      currentIndex,
    )
  }

  it('does not claim an unselected item', () => {
    expect(resolve(1, ['a', 'c'], null)).toBe(null)
  })

  it('claims when no item holds the index yet', () => {
    expect(resolve(2, ['c'], null)).toBe(2)
  })

  it('claims from a later holder', () => {
    expect(resolve(0, ['a', 'c'], 2)).toBe(0)
  })

  it('leaves the index with an earlier selected holder', () => {
    expect(resolve(2, ['a', 'c'], 0)).toBe(0)
  })

  it('takes over from an earlier holder that is no longer selected', () => {
    // `a` held the index but has been deselected, so `b` takes it and `c` then defers.
    expect(resolve(0, ['b', 'c'], 0)).toBe(1)
    expect(resolve(2, ['b', 'c'], 1)).toBe(1)
  })

  it('takes over when the earlier holder has left the registry', () => {
    const sparseRegistry: Array<string> = []
    sparseRegistry[1] = 'b'
    sparseRegistry[2] = 'c'

    expect(resolveSelectedIndex(2, 'c', sparseRegistry, ['c'], defaultItemEquality, 0)).toBe(2)
  })
})

describe('compareItemEquality and collection helpers', () => {
  const byId = (a: { id: number }, b: { id: number }) => a.id === b.id

  it('short-circuits nullish values with Object.is before calling custom comparer', () => {
    expect(compareItemEquality(null, null, () => false)).toBe(true)
    expect(compareItemEquality(null, undefined, () => true)).toBe(false)
    expect(compareItemEquality({ id: 1 }, { id: 1 }, byId)).toBe(true)
    expect(compareItemEquality({ id: 1 }, { id: 2 }, byId)).toBe(false)
  })

  it('detects dirty state for both single and array selections', () => {
    expect(isSelectedValueDirty('a', 'a', defaultItemEquality)).toBe(false)
    expect(isSelectedValueDirty('a', 'b', defaultItemEquality)).toBe(true)
    expect(isSelectedValueDirty([{ id: 1 }, { id: 2 }], [{ id: 1 }, { id: 2 }], byId)).toBe(false)
    expect(isSelectedValueDirty([{ id: 1 }], [{ id: 1 }, { id: 2 }], byId)).toBe(true)
  })

  it('finds item index, checks inclusion, and removes matching items', () => {
    const list = [{ id: 1 }, { id: 2 }, { id: 3 }]

    expect(findItemIndex(undefined, { id: 1 }, byId)).toBe(-1)
    expect(findItemIndex(list, { id: 2 }, byId)).toBe(1)
    expect(selectedValueIncludes(null, { id: 1 }, byId)).toBe(false)
    expect(selectedValueIncludes(list, { id: 3 }, byId)).toBe(true)
    expect(removeItem(list, { id: 2 }, byId)).toEqual([{ id: 1 }, { id: 3 }])
  })
})

describe('itemHasValue and stringification helpers', () => {
  it('evaluates single and multiple value presence aligned with Select', () => {
    expect(itemHasValue(null)).toBe(false)
    expect(itemHasValue(undefined)).toBe(false)
    expect(itemHasValue({ value: null, label: 'None' })).toBe(false)
    expect(itemHasValue('apple')).toBe(true)
    expect(itemHasValue({ id: '' }, false, (item) => item.id)).toBe(false)
    expect(itemHasValue({ id: 'a' }, false, (item) => item.id)).toBe(true)
    expect(itemHasValue([], true)).toBe(false)
    expect(itemHasValue(['a'], true)).toBe(true)
  })

  it('stringifies items as labels and form values', () => {
    expect(serializeValue(null)).toBe('')
    expect(serializeValue(undefined)).toBe('')
    expect(serializeValue('hello')).toBe('hello')
    expect(serializeValue(42)).toBe('42')

    expect(stringifyAsLabel({ label: 'Apple', value: 'apple' })).toBe('Apple')
    expect(stringifyAsLabel({ value: 'apple' })).toBe('apple')
    expect(stringifyAsLabel({ name: 'Apple' }, (item) => item.name)).toBe('Apple')
    expect(stringifyAsLabel(null, () => 'ignored')).toBe('')

    expect(stringifyAsValue({ label: 'Apple', value: 'apple' })).toBe('apple')
    expect(stringifyAsValue({ id: 7, name: 'Apple' }, (item) => String(item.id))).toBe('7')
    expect(stringifyAsValue(null, () => 'ignored')).toBe('')
  })
})
