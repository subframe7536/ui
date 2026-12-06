import {
  containsComposed,
  getActiveElement,
  getComposedElementDescendants,
  isHTMLElement,
  isNode,
} from '../../internals/overlay/dom'
import { getFocusableElements } from '../../internals/overlay/focus'

export { VISUALLY_HIDDEN_STYLE } from '../../internals/utils'

export const FOCUS_GUARD_ATTR = 'data-base-ui-focus-guard'

function getTabbableIn(container: HTMLElement, dir: 1 | -1): HTMLElement | undefined {
  const list = getFocusableElements(container)
  const len = list.length
  if (len === 0) {
    return undefined
  }

  const active = getActiveElement(container.ownerDocument) as HTMLElement | null
  const index = active ? list.indexOf(active) : -1
  const nextIndex = index === -1 ? (dir === 1 ? 0 : len - 1) : index + dir
  return list[nextIndex]
}

export function getNextTabbable(referenceElement: Element | null | undefined): HTMLElement | null {
  if (!referenceElement) {
    return null
  }
  return getTabbableIn(referenceElement.ownerDocument.body, 1) ?? (referenceElement as HTMLElement)
}

export function getPreviousTabbable(
  referenceElement: Element | null | undefined,
): HTMLElement | null {
  if (!referenceElement) {
    return null
  }
  return getTabbableIn(referenceElement.ownerDocument.body, -1) ?? (referenceElement as HTMLElement)
}

export function getTabbableNearElement(
  referenceElement: Element | null | undefined,
  direction: 1 | -1,
  exclude?: Element | null,
): HTMLElement | null {
  if (!referenceElement) {
    return null
  }

  const list = getFocusableElements(referenceElement.ownerDocument.body).filter(
    (el) => !exclude || !containsComposed(exclude, el),
  )
  const index = list.indexOf(referenceElement as HTMLElement)
  if (index !== -1) {
    return list[(index + direction + list.length) % list.length] ?? null
  }

  if (direction === 1) {
    return (
      list.find(
        (el) =>
          (referenceElement.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
      ) ??
      list[0] ??
      null
    )
  }

  for (let i = list.length - 1; i >= 0; i -= 1) {
    const candidate = list[i]
    if (
      candidate &&
      (referenceElement.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_PRECEDING) !== 0
    ) {
      return candidate
    }
  }
  return list.at(-1) ?? null
}

export function isOutsideFocusEvent(event: FocusEvent, container?: Element | null): boolean {
  const containerEl = container ?? (event.currentTarget as Element | null)
  const related = event.relatedTarget
  if (!containerEl || !isNode(related)) {
    return true
  }
  return !containsComposed(containerEl, related)
}

export function disableFocusInside(container: HTMLElement): void {
  const tabbableElements = getFocusableElements(container)
  for (const element of tabbableElements) {
    element.dataset.tabindex = element.getAttribute('tabindex') || ''
    element.setAttribute('tabindex', '-1')
  }
}

export function enableFocusInside(container: HTMLElement): void {
  const elements = getComposedElementDescendants(container).filter(
    (element): element is HTMLElement =>
      isHTMLElement(element) && element.matches('[data-tabindex]'),
  )
  for (const element of elements) {
    const tabindex = element.dataset.tabindex
    delete element.dataset.tabindex
    if (tabindex) {
      element.setAttribute('tabindex', tabindex)
    } else {
      element.removeAttribute('tabindex')
    }
  }
}
