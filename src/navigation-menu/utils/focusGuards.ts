import type { JSX } from '@solidjs/web'

import { containsComposed, isNode } from '../../internals/overlay/dom'
import { getFocusableElements } from '../../internals/overlay/focus'

export const FOCUS_GUARD_ATTR = 'data-base-ui-focus-guard'

export const VISUALLY_HIDDEN_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: '0',
  left: '0',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  'white-space': 'nowrap',
  border: '0',
}

function isNotFocusGuard(el: HTMLElement): boolean {
  return !el.hasAttribute(FOCUS_GUARD_ATTR)
}

export function isOutsideFocusEvent(event: FocusEvent, container?: Element | null): boolean {
  const containerEl = container ?? (event.currentTarget as Element | null)
  const related = event.relatedTarget
  if (!containerEl || !isNode(related)) {
    return true
  }
  return !containsComposed(containerEl, related)
}

export function getFirstTabbableIn(container: HTMLElement | undefined): HTMLElement | undefined {
  if (!container) {
    return undefined
  }
  return getFocusableElements(container).find(isNotFocusGuard)
}

export function getLastTabbableIn(container: HTMLElement | undefined): HTMLElement | undefined {
  if (!container) {
    return undefined
  }
  const focusables = getFocusableElements(container).filter(isNotFocusGuard)
  return focusables.at(-1)
}

export function getAdjacentTabbable(
  element: HTMLElement | null | undefined,
  delta: 1 | -1,
): HTMLElement | undefined {
  if (!element) {
    return undefined
  }
  const body = element.ownerDocument.body
  const all = getFocusableElements(body).filter(isNotFocusGuard)
  const idx = all.indexOf(element)
  if (idx === -1) {
    return undefined
  }
  return all[idx + delta]
}
