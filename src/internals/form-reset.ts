import { createEffect, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import { attachEventListener } from './event-listener'

function isHtmlFormElement(node: unknown): node is HTMLFormElement {
  return (
    typeof node === 'object' &&
    node !== null &&
    (node as Node).nodeType === 1 &&
    (node as Element).tagName === 'FORM'
  )
}

function getFormElement(element: Element | null | undefined): HTMLFormElement | null {
  if (!element) {
    return null
  }

  if ('form' in element) {
    if (isHtmlFormElement(element.form)) {
      return element.form
    }
    if (element.form === null && !element.hasAttribute('form')) {
      return null
    }
  }

  const formId = element.getAttribute('form')
  if (formId) {
    const ownerDoc = element.ownerDocument ?? document
    const linkedForm = ownerDoc.getElementById(formId)
    if (isHtmlFormElement(linkedForm)) {
      return linkedForm
    }
  }

  return element.closest('form')
}

/**
 * Listens for native `<form>` `reset` events on the form associated with `getElement()`
 * (via the element's `.form` property, `form` attribute, or nearest ancestor `<form>`)
 * and invokes `onReset`.
 *
 * Resolves the associated form inside the effect callback so elements attached to the DOM
 * after initial `ref` assignment (such as external `form="..."` associations) are found reliably.
 * Automatically rebinds when the target element changes and cleans up on unmount.
 */
export function createFormResetListener(
  getElement: Accessor<Element | null | undefined>,
  onReset: (event: Event) => void,
  formId?: Accessor<string | undefined>,
): void {
  const handleReset = (event: Event): void => {
    if (event.defaultPrevented) {
      return
    }
    untrack(() => onReset(event))
  }

  createEffect(
    () => [getElement(), formId?.()] as const,
    ([element]) => {
      const form = getFormElement(element)
      if (!form) {
        return
      }

      return attachEventListener(form, 'reset', handleReset)
    },
  )
}
