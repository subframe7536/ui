import {
  compareItemEquality,
  defaultItemEquality,
  stringifyAsLabel,
} from '../../../internals/item-equality'
import type { ItemEqualityComparer } from '../../../internals/item-equality'

export interface Group<Item = any> {
  value: unknown
  items: Array<Item>
}

/**
 * Checks whether an items array is grouped (each entry is an object with an `items` array).
 */
export function isGroupedItems<Item>(
  items: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined,
): items is ReadonlyArray<Group<Item>> {
  return (
    Array.isArray(items) &&
    items.length > 0 &&
    typeof items[0] === 'object' &&
    items[0] !== null &&
    'items' in items[0] &&
    Array.isArray((items[0] as Group<Item>).items)
  )
}

/**
 * Flattens either a flat item array or an array of groups into a single flat leaf-item array.
 */
export function flattenLeafItems<Item>(
  items: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined,
): ReadonlyArray<Item> {
  if (!items || items.length === 0) {
    return []
  }
  if (!isGroupedItems(items)) {
    return items as ReadonlyArray<Item>
  }
  const flat: Array<Item> = []
  for (const group of items) {
    for (const item of group.items) {
      flat.push(item)
    }
  }
  return flat
}

function findMatchingItem<Item>(
  value: unknown,
  items: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined,
  isItemEqualToValue: ItemEqualityComparer = defaultItemEquality,
): Item | undefined {
  if (!items) {
    return undefined
  }
  const flat = flattenLeafItems(items)
  for (const item of flat) {
    if (item !== undefined && item !== null && typeof item === 'object' && 'value' in item) {
      if (compareItemEquality((item as { value: unknown }).value, value, isItemEqualToValue)) {
        return item
      }
    } else if (compareItemEquality(item, value, isItemEqualToValue)) {
      return item
    }
  }
  return undefined
}

/**
 * Resolves the display label for a single selected value.
 */
export function resolveSelectedLabel<Item>(
  selectedValue: unknown,
  items: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined,
  itemToStringLabel?: (item: any) => string,
  isItemEqualToValue: ItemEqualityComparer = defaultItemEquality,
): string {
  if (itemToStringLabel && selectedValue !== undefined && selectedValue !== null) {
    return itemToStringLabel(selectedValue) ?? ''
  }
  if (selectedValue === undefined || selectedValue === null) {
    const matchedNull = findMatchingItem(selectedValue, items, isItemEqualToValue)
    if (matchedNull && typeof matchedNull === 'object' && 'label' in matchedNull) {
      return String((matchedNull as { label: unknown }).label ?? '')
    }
    return ''
  }
  const matched = findMatchingItem(selectedValue, items, isItemEqualToValue)
  if (matched !== undefined) {
    return stringifyAsLabel(matched, itemToStringLabel)
  }
  return stringifyAsLabel(selectedValue, itemToStringLabel)
}

/**
 * Resolves the display labels for an array of selected values.
 */
export function resolveMultipleLabels<Item>(
  selectedValues: ReadonlyArray<unknown>,
  items: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined,
  itemToStringLabel?: (item: any) => string,
  isItemEqualToValue: ItemEqualityComparer = defaultItemEquality,
): string {
  return selectedValues
    .map((val) => resolveSelectedLabel(val, items, itemToStringLabel, isItemEqualToValue))
    .join(', ')
}
