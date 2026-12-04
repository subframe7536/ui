import { useComboboxDerivedItemsContext } from '../ComboboxRootContext'

/**
 * Returns the internally filtered items.
 * Treat the result as read-only: it is internal state and may be a shared frozen array.
 */
export function useFilteredItems<T>(): T[] {
  const ctx = useComboboxDerivedItemsContext()
  return ctx.filteredItems() as T[]
}
