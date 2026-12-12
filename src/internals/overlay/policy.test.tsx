import { createRoot, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { createOverlayModalEffects, resolveOverlayPolicy } from './policy'
import type { OverlayModalMode } from './policy'

describe('resolveOverlayPolicy & createOverlayModalEffects', () => {
  it('derives backward-compatible defaults from modal mode and disablePointerDismissal', () => {
    const [modal, setModal] = createSignal<OverlayModalMode>(false)
    const [disablePointerDismissal, setDisablePointerDismissal] = createSignal(false)

    const policy = resolveOverlayPolicy({ modal, disablePointerDismissal })

    expect(policy.isFullModal()).toBe(false)
    expect(policy.shouldTrapFocus()).toBe(false)
    expect(policy.shouldLockScroll()).toBe(false)
    expect(policy.shouldAriaHide()).toBe(false)
    expect(policy.closeOnEscape()).toBe(true)
    expect(policy.closeOnOutsidePress()).toBe(true)
    expect(policy.transitionEnabled()).toBe(true)

    setModal('trap-focus')
    flush()
    expect(policy.isFullModal()).toBe(false)
    expect(policy.shouldTrapFocus()).toBe(true)
    expect(policy.shouldLockScroll()).toBe(false)
    expect(policy.shouldAriaHide()).toBe(false)

    setModal(true)
    flush()
    expect(policy.isFullModal()).toBe(true)
    expect(policy.shouldTrapFocus()).toBe(true)
    expect(policy.shouldLockScroll()).toBe(true)
    expect(policy.shouldAriaHide()).toBe(true)

    setDisablePointerDismissal(true)
    flush()
    expect(policy.closeOnOutsidePress()).toBe(false)
  })

  it('supports independent preventScroll, ariaHideOutside, trapFocus, dismissal, and suspendModal overrides', () => {
    const modal = (): OverlayModalMode => true
    const [preventScroll, setPreventScroll] = createSignal<boolean | undefined>(false)
    const [ariaHideOutside, setAriaHideOutside] = createSignal<boolean | undefined>(true)
    const [closeOnEscape, setCloseOnEscape] = createSignal<boolean | undefined>(false)
    const [closeOnOutsidePress, setCloseOnOutsidePress] = createSignal<boolean | undefined>(true)
    const [suspendModal, setSuspendModal] = createSignal(false)

    const policy = resolveOverlayPolicy({
      modal,
      preventScroll,
      ariaHideOutside,
      closeOnEscape,
      closeOnOutsidePress,
      disablePointerDismissal: () => true,
      suspendModal,
    })

    expect(policy.shouldLockScroll()).toBe(false)
    expect(policy.shouldAriaHide()).toBe(true)
    expect(policy.closeOnEscape()).toBe(false)
    expect(policy.closeOnOutsidePress()).toBe(true)

    setPreventScroll(true)
    setAriaHideOutside(false)
    flush()
    expect(policy.shouldLockScroll()).toBe(true)
    expect(policy.shouldAriaHide()).toBe(false)

    setSuspendModal(true)
    flush()
    expect(policy.shouldLockScroll()).toBe(false)
    expect(policy.shouldAriaHide()).toBe(false)
    expect(policy.shouldTrapFocus()).toBe(false)

    setCloseOnEscape(true)
    setCloseOnOutsidePress(false)
    flush()
    expect(policy.closeOnEscape()).toBe(true)
    expect(policy.closeOnOutsidePress()).toBe(false)
  })

  it('applies body scroll lock and aria-hide independently and cleans up on toggle', () => {
    const sibling = document.createElement('div')
    const popup = document.createElement('div')
    document.body.append(sibling, popup)

    const [active, setActive] = createSignal(true)
    const [preventScroll, setPreventScroll] = createSignal(false)
    const [ariaHide, setAriaHide] = createSignal(true)

    let dispose!: () => void
    createRoot((d) => {
      dispose = d
      createOverlayModalEffects({
        active,
        popupElement: () => popup,
        shouldLockScroll: preventScroll,
        shouldAriaHide: ariaHide,
      })
    })
    flush()

    // aria-hide active without scroll lock
    expect(sibling.getAttribute('aria-hidden')).toBe('true')
    expect(document.body.style.overflow).not.toBe('hidden')

    // enable scroll lock, disable aria-hide
    setPreventScroll(true)
    setAriaHide(false)
    flush()
    expect(sibling.getAttribute('aria-hidden')).toBeNull()
    expect(document.body.style.overflow).toBe('hidden')

    // close overlay -> releases scroll lock
    setActive(false)
    flush()
    expect(document.body.style.overflow).not.toBe('hidden')

    dispose()
    sibling.remove()
    popup.remove()
  })
})
