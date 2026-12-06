/**
 * Function used to compare an item value against a selected value for equality.
 */
export type ItemEqualityComparer<Item = any, Value = Item> = (
  itemValue: Item,
  selectedValue: Value,
) => boolean

/**
 * Compares two arrays element-wise.
 *
 * The default comparison is `Object.is`, so `NaN` equals `NaN` and `0` does not equal `-0`.
 */
export function areArraysEqual<Item>(
  array1: ReadonlyArray<Item>,
  array2: ReadonlyArray<Item>,
  itemComparer: (a: Item, b: Item) => boolean = Object.is,
): boolean {
  const { length } = array1

  if (length !== array2.length) {
    return false
  }

  for (let i = 0; i < length; i += 1) {
    if (!itemComparer(array1[i] as Item, array2[i] as Item)) {
      return false
    }
  }

  return true
}

/**
 * Default item equality comparer using `Object.is`.
 *
 * Compared by identity in `findSelectionIndex`; don't wrap it.
 */
export const defaultItemEquality: ItemEqualityComparer = (itemValue, selectedValue) =>
  Object.is(itemValue, selectedValue)

/**
 * Compares an item value with a selected value using the provided comparer.
 * Nullish values are compared with `Object.is` before invoking a custom comparer.
 */
export function compareItemEquality<Item, Value>(
  itemValue: Item,
  selectedValue: Value,
  comparer: ItemEqualityComparer<Item, Value> = defaultItemEquality,
): boolean {
  if (
    itemValue === undefined ||
    itemValue === null ||
    selectedValue === undefined ||
    selectedValue === null
  ) {
    return Object.is(itemValue, selectedValue)
  }
  return comparer(itemValue, selectedValue)
}

/**
 * Determines whether the current selection differs from the initial selection.
 */
export function isSelectedValueDirty(
  currentValue: unknown,
  initialValue: unknown,
  comparer: ItemEqualityComparer = defaultItemEquality,
): boolean {
  if (Array.isArray(currentValue) && Array.isArray(initialValue)) {
    return !areArraysEqual(currentValue, initialValue, (itemValue, initialItemValue) =>
      compareItemEquality(itemValue, initialItemValue, comparer),
    )
  }

  return !compareItemEquality(currentValue, initialValue, comparer)
}

/**
 * Checks whether `selectedValues` contains an entry equal to `itemValue`.
 * `undefined` entries in `selectedValues` are never matched.
 */
export function selectedValueIncludes<Item, Value>(
  selectedValues: ReadonlyArray<Item> | undefined | null,
  itemValue: Value,
  comparer: ItemEqualityComparer<Value, Item> = defaultItemEquality,
): boolean {
  if (!selectedValues) {
    return false
  }
  return selectedValues.some((selectedValue) => {
    if (selectedValue === undefined) {
      return false
    }
    return compareItemEquality(itemValue, selectedValue, comparer)
  })
}

/**
 * Finds the index of the first item in `itemValues` matching `selectedValue`.
 * Returns `-1` if `itemValues` is nullish or no matching item is found.
 */
export function findItemIndex<Item, Value>(
  itemValues: ReadonlyArray<Item> | undefined | null,
  selectedValue: Value,
  comparer: ItemEqualityComparer<Item, Value> = defaultItemEquality,
): number {
  if (!itemValues) {
    return -1
  }
  return itemValues.findIndex((itemValue) => {
    if (itemValue === undefined) {
      return false
    }
    return compareItemEquality(itemValue, selectedValue, comparer)
  })
}

// The default comparer is `Object.is`, so the values can be indexed instead of rescanned
// for every item. A custom comparer may match values that don't hash alike.
function createSelectionMatcher<Item, Value>(
  selectedValues: ReadonlyArray<Value>,
  comparer: ItemEqualityComparer<Item, Value>,
): (itemValue: Item) => boolean {
  if (comparer !== defaultItemEquality) {
    return (itemValue) => selectedValueIncludes(selectedValues, itemValue, comparer)
  }
  const index = new Set<unknown>(selectedValues)
  index.delete(undefined)
  // `Set` treats +0 and -0 as equal; `Object.is` does not.
  return (itemValue) =>
    index.has(itemValue) && (itemValue !== 0 || selectedValues.some((v) => Object.is(itemValue, v)))
}

/**
 * Finds the index of the first selected item in `itemValues`.
 * In multiple mode, anchors to the first selected item in rendered order rather than value order.
 */
export function findSelectionIndex<Item, Value>(
  itemValues: ReadonlyArray<Item>,
  selectedValue: Value | ReadonlyArray<Value> | null | undefined,
  comparer: ItemEqualityComparer<Item, Value> = defaultItemEquality,
  multiple = false,
): number | null {
  // Only treat the value as a list in multiple mode: an array can itself be a valid
  // single-select value.
  const index =
    multiple && Array.isArray(selectedValue)
      ? // Anchor to the first selected item in rendered order so the index does not depend
        // on the order in which the values were added to the array.
        itemValues.findIndex(createSelectionMatcher(selectedValue, comparer))
      : findItemIndex(itemValues, selectedValue as Value, comparer)
  return index === -1 ? null : index
}

/**
 * Resolves the first selected index as items register or change.
 */
export function resolveSelectedIndex<Item, Value>(
  index: number,
  itemValue: Item,
  registry: ReadonlyArray<Item>,
  selectedValues: ReadonlyArray<Value>,
  comparer: ItemEqualityComparer<Item, Value>,
  currentIndex: number | null,
): number | null {
  if (selectedValueIncludes(selectedValues, itemValue, comparer)) {
    // A later item only takes over once the current anchor stops being selected.
    return currentIndex !== undefined &&
      currentIndex !== null &&
      index > currentIndex &&
      selectedValueIncludes(selectedValues, registry[currentIndex] as Item, comparer)
      ? currentIndex
      : index
  }
  // The holder re-elects the anchor once it stops being selected.
  return index === currentIndex
    ? findSelectionIndex(registry, selectedValues, comparer, true)
    : currentIndex
}

/**
 * Returns a new array with all entries equal to `itemValue` removed.
 */
export function removeItem<Item, Value>(
  selectedValues: ReadonlyArray<Item>,
  itemValue: Value,
  comparer: ItemEqualityComparer<Value, Item> = defaultItemEquality,
): Array<Item> {
  return selectedValues.filter(
    (selectedValue) => !compareItemEquality(itemValue, selectedValue, comparer),
  )
}

/**
 * Serializes an arbitrary value into a string representation.
 * Nullish values serialize to an empty string.
 */
export function serializeValue(value: unknown): string {
  if (value === undefined || value === null) {
    return ''
  }
  if (typeof value === 'string') {
    return value
  }
  try {
    return JSON.stringify(value) ?? String(value)
  } catch {
    return String(value)
  }
}

/**
 * Converts an item into a human-readable label string.
 * Uses `itemToStringLabel` when provided, otherwise falls back to `item.label`, `item.value`,
 * or `serializeValue(item)`.
 */
export function stringifyAsLabel<Item = unknown>(
  item: Item,
  itemToStringLabel?: (item: Item) => string,
): string {
  if (itemToStringLabel && item !== undefined && item !== null) {
    return itemToStringLabel(item) ?? ''
  }
  if (item && typeof item === 'object') {
    if ('label' in item && item.label !== undefined && item.label !== null) {
      return String(item.label)
    }
    if ('value' in item) {
      return String(item.value)
    }
  }
  return serializeValue(item)
}

/**
 * Converts an item into a form-submission value string.
 * Uses `itemToStringValue` when provided, otherwise serializes `item.value` for `{ value, label }`
 * objects or falls back to `serializeValue(item)`.
 */
export function stringifyAsValue<Item = unknown>(
  item: Item,
  itemToStringValue?: (item: Item) => string,
): string {
  if (itemToStringValue && item !== undefined && item !== null) {
    return itemToStringValue(item) ?? ''
  }
  if (item && typeof item === 'object' && 'value' in item && 'label' in item) {
    return serializeValue(item.value)
  }
  return serializeValue(item)
}

/**
 * Determines whether a single or multiple selection value is considered non-empty
 * (aligned with `Select` placeholder and filled state semantics).
 */
export function itemHasValue<Item = unknown>(
  value: Item | ReadonlyArray<Item> | null | undefined,
  multiple = false,
  itemToStringValue?: (item: Item) => string,
): boolean {
  if (multiple) {
    return Array.isArray(value) && value.length > 0
  }
  if (value === undefined || value === null) {
    return false
  }
  if (itemToStringValue) {
    return itemToStringValue(value as Item) !== ''
  }
  if (
    typeof value === 'object' &&
    'value' in value &&
    (value as { value: unknown }).value === null
  ) {
    return false
  }
  return true
}
