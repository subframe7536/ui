import { untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import type { ComboboxRootContextValue } from '../root/ComboboxRootContext'

function isInteractiveElement(element: Element | null): boolean {
  if (!element) {
    return false
  }
  const interactiveSelector =
    'button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'
  return Boolean(element.closest(interactiveSelector))
}

export function handleInputPress(
  event: MouseEvent & { baseUIHandlerPrevented?: boolean | undefined },
  ctx: ComboboxRootContextValue,
  disabled: boolean,
  shouldIgnoreTarget?: ((target: Element | null) => boolean) | undefined,
): void {
  if (event.baseUIHandlerPrevented) {
    return
  }

  const currentTarget = event.currentTarget as HTMLElement | null
  const target = event.target instanceof Element ? event.target : null

  if (target && currentTarget && !currentTarget.contains(target)) {
    return
  }

  if (target !== currentTarget && (shouldIgnoreTarget?.(target) || isInteractiveElement(target))) {
    return
  }

  event.preventDefault()

  if (disabled) {
    return
  }

  untrack(ctx.inputElement)?.focus()

  if (untrack(ctx.openOnInputClick)) {
    ctx.setOpen(true, createChangeEventDetails('input-press', event))
  }
}
