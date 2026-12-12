import { createEffect } from 'solid-js'
import type { Accessor } from 'solid-js'

import { acquireAriaHideOutside } from './aria-hide'
import { acquireBodyScrollLock } from './scroll-lock'

export type OverlayModalMode = boolean | 'trap-focus'

export interface OverlayPolicyInput {
  /** Modal behavior mode (`true`, `false`, or `'trap-focus'`). @default false */
  modal?: Accessor<OverlayModalMode | undefined>
  /** Explicit scroll-lock override. Defaults to `modal === true` when omitted. */
  preventScroll?: Accessor<boolean | undefined>
  /** Explicit `aria-hidden` outside-subtree override. Defaults to `modal === true` when omitted. */
  ariaHideOutside?: Accessor<boolean | undefined>
  /** Explicit focus-trap override. Defaults to `modal === true || modal === 'trap-focus'` when omitted. */
  trapFocus?: Accessor<boolean | undefined>
  /** Whether pressing Escape dismisses the overlay. @default true */
  closeOnEscape?: Accessor<boolean | undefined>
  /** Explicit outside-press dismissal override. Defaults to `!disablePointerDismissal` when omitted. */
  closeOnOutsidePress?: Accessor<boolean | undefined>
  /** Backward-compatible pointer dismissal disable flag. @default false */
  disablePointerDismissal?: Accessor<boolean | undefined>
  /** Whether exit/enter transition tracking is enabled. @default true */
  transition?: Accessor<boolean | undefined>
  /** Temporarily suspends modal side effects (e.g. hover-opened popovers/menus). */
  suspendModal?: Accessor<boolean>
}

export interface ResolvedOverlayPolicy {
  modal: Accessor<OverlayModalMode>
  isFullModal: Accessor<boolean>
  shouldTrapFocus: Accessor<boolean>
  shouldLockScroll: Accessor<boolean>
  shouldAriaHide: Accessor<boolean>
  closeOnEscape: Accessor<boolean>
  closeOnOutsidePress: Accessor<boolean>
  transitionEnabled: Accessor<boolean>
}

/**
 * Resolves composable overlay modal, scroll-lock, focus, dismissal, and transition policies
 * with backward-compatible defaults.
 */
export function resolveOverlayPolicy(input: OverlayPolicyInput = {}): ResolvedOverlayPolicy {
  const modal = (): OverlayModalMode => input.modal?.() ?? false
  const isSuspended = (): boolean => Boolean(input.suspendModal?.())
  const isFullModal = (): boolean => modal() === true && !isSuspended()

  const shouldTrapFocus = (): boolean => {
    const explicit = input.trapFocus?.()
    if (explicit !== undefined) {
      return explicit && !isSuspended()
    }
    const mode = modal()
    return (mode === true || mode === 'trap-focus') && !isSuspended()
  }

  const shouldLockScroll = (): boolean => {
    const explicit = input.preventScroll?.()
    if (explicit !== undefined) {
      return explicit && !isSuspended()
    }
    return isFullModal()
  }

  const shouldAriaHide = (): boolean => {
    const explicit = input.ariaHideOutside?.()
    if (explicit !== undefined) {
      return explicit && !isSuspended()
    }
    return isFullModal()
  }

  const closeOnEscape = (): boolean => input.closeOnEscape?.() ?? true

  const closeOnOutsidePress = (): boolean => {
    const explicit = input.closeOnOutsidePress?.()
    if (explicit !== undefined) {
      return explicit
    }
    return !(input.disablePointerDismissal?.() ?? false)
  }

  const transitionEnabled = (): boolean => input.transition?.() ?? true

  return {
    modal,
    isFullModal,
    shouldTrapFocus,
    shouldLockScroll,
    shouldAriaHide,
    closeOnEscape,
    closeOnOutsidePress,
    transitionEnabled,
  }
}

export interface CreateOverlayModalEffectsOptions {
  active: Accessor<boolean>
  popupElement: Accessor<HTMLElement | undefined>
  shouldLockScroll: Accessor<boolean>
  shouldAriaHide: Accessor<boolean>
  /** Optional fallback element for scroll-lock document resolution when popup is not yet mounted. */
  scrollLockTarget?: Accessor<HTMLElement | undefined>
}

/**
 * Applies independent body scroll lock and outside-subtree `aria-hidden` effects
 * driven by a `ResolvedOverlayPolicy`.
 */
export function createOverlayModalEffects(options: CreateOverlayModalEffectsOptions): void {
  createEffect(
    () => {
      if (!options.active() || !options.shouldLockScroll()) {
        return null
      }
      return options.popupElement() ?? options.scrollLockTarget?.() ?? null
    },
    (target) => {
      if (!target) {
        return
      }
      return acquireBodyScrollLock(target)
    },
  )

  createEffect(
    () => {
      if (!options.active() || !options.shouldAriaHide()) {
        return null
      }
      return options.popupElement() ?? null
    },
    (popup) => {
      if (!popup) {
        return
      }
      return acquireAriaHideOutside(popup)
    },
  )
}
