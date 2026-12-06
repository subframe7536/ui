import type { JSX } from '@solidjs/web'

import {
  containsComposed,
  getActiveElement,
  getComposedElementAncestors,
  getComposedElementDescendants,
  isHTMLElement,
  isNode,
} from '../../internals/overlay/dom'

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

const CANDIDATE_SELECTOR =
  'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'

function getDetailsSummary(details: Element): Element | undefined {
  return Array.from(details.children).find((child) => child.localName === 'summary')
}

function isFocusableCandidate(element: Element | null): element is HTMLElement {
  if (!element || !isHTMLElement(element) || !element.matches(CANDIDATE_SELECTOR)) {
    return false
  }
  const nodeName = element.localName
  if (nodeName === 'summary') {
    return (
      element.parentElement !== null &&
      element.parentElement.localName === 'details' &&
      getDetailsSummary(element.parentElement) === element
    )
  }
  if (nodeName === 'details') {
    return getDetailsSummary(element) === undefined
  }
  if (nodeName === 'input') {
    return (element as HTMLInputElement).type !== 'hidden'
  }
  return true
}

function isFocusableElement(element: Element | null): element is HTMLElement {
  if (!isFocusableCandidate(element) || !element.isConnected || element.matches(':disabled')) {
    return false
  }

  for (const current of getComposedElementAncestors(element)) {
    const isAncestor = current !== element
    const isSlot = current.localName === 'slot'

    if (
      current.hasAttribute('inert') ||
      (current as HTMLElement & { inert?: boolean }).inert === true ||
      current.hasAttribute('hidden')
    ) {
      return false
    }

    if (
      isAncestor &&
      current.localName === 'details' &&
      !(current as HTMLDetailsElement).open &&
      !containsComposed(getDetailsSummary(current) ?? current, element)
    ) {
      return false
    }

    if (!isSlot) {
      const style = current.ownerDocument.defaultView?.getComputedStyle(current)
      if (style?.display === 'none') {
        return false
      }
      if (!isAncestor && (style?.visibility === 'hidden' || style?.visibility === 'collapse')) {
        return false
      }
    }
  }

  return true
}

function getTabIndex(element: HTMLElement): number {
  const tabIndex = element.tabIndex
  if (tabIndex < 0) {
    const nodeName = element.localName
    if (
      nodeName === 'details' ||
      nodeName === 'audio' ||
      nodeName === 'video' ||
      element.isContentEditable
    ) {
      return 0
    }
  }
  return tabIndex
}

function getNamedRadioInput(element: HTMLElement): HTMLInputElement | null {
  if (element.localName !== 'input') {
    return null
  }
  const input = element as HTMLInputElement
  return input.type === 'radio' && input.name !== '' ? input : null
}

function isTabbableRadio(element: HTMLElement, candidates: Array<HTMLElement>): boolean {
  const input = getNamedRadioInput(element)
  if (!input) {
    return true
  }

  const checkedRadio = candidates.find((candidate) => {
    const radio = getNamedRadioInput(candidate)
    return radio?.name === input.name && radio.form === input.form && radio.checked
  })

  if (checkedRadio) {
    return checkedRadio === input
  }

  return (
    candidates.find((candidate) => {
      const radio = getNamedRadioInput(candidate)
      return radio?.name === input.name && radio.form === input.form
    }) === input
  )
}

function isTabbable(element: Element | null): element is HTMLElement {
  return isFocusableElement(element) && getTabIndex(element) >= 0
}

function getTabbableElements(container: Element): Array<HTMLElement> {
  const candidates = getComposedElementDescendants(container).filter(isFocusableElement)
  return candidates.filter(
    (element) => getTabIndex(element) >= 0 && isTabbableRadio(element, candidates),
  )
}

function getTabbableIn(container: HTMLElement, dir: 1 | -1): HTMLElement | undefined {
  const list = getTabbableElements(container)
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

  const list = getComposedElementDescendants(referenceElement.ownerDocument.body).filter(
    isFocusableCandidate,
  )
  const index = list.indexOf(referenceElement as HTMLElement)
  if (index === -1) {
    return null
  }

  const candidates = list.filter(isFocusableElement)
  for (let offset = 1; offset < list.length; offset += 1) {
    const element = list[(index + direction * offset + list.length) % list.length]
    if (
      element &&
      (!exclude || !containsComposed(exclude, element)) &&
      isTabbable(element) &&
      isTabbableRadio(element, candidates)
    ) {
      return element
    }
  }

  return list[index] ?? null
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
  const tabbableElements = getTabbableElements(container)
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
