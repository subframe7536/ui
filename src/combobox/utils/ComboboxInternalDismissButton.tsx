import type { JSX } from '@solidjs/web'
import { createEffect, createSignal } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import { VISUALLY_HIDDEN_INPUT_STYLE } from '../../internals/utils'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

/**
 * A visually hidden button that lets screen reader users dismiss the popup.
 * Rendered before the input and after the popup while the popup traps focus.
 * @internal
 */
export function ComboboxInternalDismissButton(): JSX.Element {
  const ctx = useComboboxRootContext()
  const button = createButtonBehavior({
    nativeButton: () => false,
    disabled: () => false,
  })

  const [el, setEl] = createSignal<HTMLElement>()
  createEffect(el, (node) => (node ? ctx.registerDismissElement(node) : undefined))

  function dismiss(event: MouseEvent | KeyboardEvent): void {
    ctx.setOpen(
      false,
      createChangeEventDetails(REASONS.closePress, event, event.currentTarget as Element),
    )
  }

  return (
    <span
      ref={(node) => setEl(node)}
      role={button.role()}
      aria-label="Dismiss"
      style={VISUALLY_HIDDEN_INPUT_STYLE}
      onClick={(event) => button.handleClick(event, dismiss)}
      onKeyDown={(event) => button.handleKeyDown(event)}
      onKeyUp={(event) => button.handleKeyUp(event)}
    />
  )
}
