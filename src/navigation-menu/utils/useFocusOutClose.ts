import { untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

/**
 * Returns a blur handler for triggers and links that closes the menu when focus leaves it.
 */
export function useFocusOutClose(): (event: FocusEvent) => void {
  const root = useNavigationMenuRootContext()

  return function handleBlur(event: FocusEvent): void {
    const positionerEl = untrack(root.positionerElement)
    const popupEl = untrack(root.popupElement)
    const rootEl = untrack(root.rootElement)
    const currentTarget = event.currentTarget as HTMLElement | null
    const relatedTarget = isNode(event.relatedTarget) ? event.relatedTarget : null

    if (
      positionerEl &&
      popupEl &&
      (!currentTarget || !containsComposed(popupEl, currentTarget)) &&
      (!relatedTarget || !containsComposed(popupEl, relatedTarget)) &&
      (!rootEl || !relatedTarget || !containsComposed(rootEl, relatedTarget)) &&
      !root.descendantContains(relatedTarget)
    ) {
      root.setValue(null, createChangeEventDetails(REASONS.focusOut, event))
    }
  }
}
