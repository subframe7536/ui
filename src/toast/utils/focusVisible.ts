/**
 * Checks whether an element currently matches `:focus-visible`.
 * Falls back gracefully in environments (such as older jsdom) where `:focus-visible` may throw.
 */
export function isFocusVisible(element: Element | null | undefined): boolean {
  if (!element || typeof element.matches !== 'function') {
    return false
  }
  try {
    return element.matches(':focus-visible')
  } catch {
    return true
  }
}
