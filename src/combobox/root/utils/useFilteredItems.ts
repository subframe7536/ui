import { useComboboxRootContext } from '../ComboboxRootContext'

/**
 * Returns the internally filtered items.
 * Treat the result as read-only: it is internal state and may be a shared frozen array.
 */
export function useFilteredItems<T>(): Array<T> {
  const ctx = useComboboxRootContext()
  return ctx.filteredItems() as Array<T>
}
