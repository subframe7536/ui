import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, flush, omit, onCleanup, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import type { CompositeItem } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isElement, isNode } from '../../internals/overlay/dom'
import type { Point } from '../../internals/overlay/safe-polygon'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useNavigationMenuItemContext } from '../item/NavigationMenuItemContext'
import * as NavigationMenuPopupCssVars from '../popup/NavigationMenuPopupCssVars'
import * as NavigationMenuPositionerCssVars from '../positioner/NavigationMenuPositionerCssVars'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import { useOptionalNavigationMenuCompositeContext } from '../utils/compositeContext'
import { NAVIGATION_MENU_TRIGGER_IDENTIFIER, PATIENT_CLICK_THRESHOLD } from '../utils/constants'
import {
  FOCUS_GUARD_ATTR,
  VISUALLY_HIDDEN_STYLE,
  getNextTabbable,
  getPreviousTabbable,
  getTabbableNearElement,
  isOutsideFocusEvent,
} from '../utils/focusGuards'
import { getCssDimensions } from '../utils/getCssDimensions'
import { setPopupSize, setPositionerSize, setSharedFixedSize } from '../utils/setSharedFixedSize'
import { useFocusOutClose } from '../utils/useFocusOutClose'

const DEFAULT_SIZE = { width: 0, height: 0 }

export interface NavigationMenuTriggerState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open and the item is active.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
}

export interface NavigationMenuTriggerProps
  extends NativeButtonProps, BaseUIComponentProps<'button', NavigationMenuTriggerState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

function setAutoSizes(element: HTMLElement): void {
  element.style.setProperty(NavigationMenuPopupCssVars.popupWidth, 'auto')
  element.style.setProperty(NavigationMenuPopupCssVars.popupHeight, 'auto')
}

function measureWithoutFixedSizes(
  popup: HTMLElement,
  positioner: HTMLElement,
): { width: number; height: number } {
  popup.style.removeProperty(NavigationMenuPopupCssVars.popupWidth)
  popup.style.removeProperty(NavigationMenuPopupCssVars.popupHeight)
  positioner.style.removeProperty(NavigationMenuPositionerCssVars.positionerWidth)
  positioner.style.removeProperty(NavigationMenuPositionerCssVars.positionerHeight)
  return getCssDimensions(popup)
}

function getPlacementFromElements(anchorElement: Element, positionerElement: HTMLElement): Side {
  const reference = anchorElement.getBoundingClientRect()
  const floating = positionerElement.getBoundingClientRect()
  const deltaX = floating.left + floating.width / 2 - (reference.left + reference.width / 2)
  const deltaY = floating.top + floating.height / 2 - (reference.top + reference.height / 2)

  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    return deltaX >= 0 ? 'right' : 'left'
  }

  return deltaY >= 0 ? 'bottom' : 'top'
}

interface AnimationFrameHandle {
  request: (fn: () => void) => void
  cancel: () => void
}

function createAnimationFrameHandle(): AnimationFrameHandle {
  let frameId: number | undefined
  return {
    request(fn) {
      if (frameId !== undefined && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId)
      }
      if (typeof requestAnimationFrame === 'function') {
        frameId = requestAnimationFrame(() => {
          frameId = undefined
          fn()
        })
      } else {
        fn()
      }
    },
    cancel() {
      if (frameId !== undefined && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId)
        frameId = undefined
      }
    },
  }
}

function runOnceAnimationsFinish(
  element: HTMLElement,
  fnToExecute: () => void,
  signal?: AbortSignal,
): void {
  const onDone = () => {
    if (signal?.aborted) {
      return
    }
    fnToExecute()
  }

  if (typeof element.getAnimations !== 'function') {
    onDone()
    return
  }

  const executeCheck = () => {
    if (signal?.aborted) {
      return
    }
    const animations = element.getAnimations().filter((a) => {
      const t = a.effect?.getComputedTiming()
      return t ? Number.isFinite(t.duration) : true
    })
    if (animations.length === 0) {
      onDone()
      return
    }
    void Promise.allSettled(animations.map((a) => a.finished)).then(() => {
      onDone()
    })
  }

  if (typeof requestAnimationFrame === 'function') {
    const id = requestAnimationFrame(executeCheck)
    signal?.addEventListener(
      'abort',
      () => {
        cancelAnimationFrame(id)
      },
      { once: true },
    )
  } else {
    queueMicrotask(executeCheck)
  }
}

/**
 * Opens the navigation menu popup when hovered or clicked, revealing the
 * associated content.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuTrigger(props: NavigationMenuTriggerProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const item = useNavigationMenuItemContext()
  const composite = useOptionalNavigationMenuCompositeContext()
  const direction = useDirection()
  const handleBlur = useFocusOutClose()

  const disabled = (): boolean => Boolean(props.disabled)
  const nativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)
  const isActiveItem = (): boolean => root.open() && root.value() === item.value()
  const interactionsEnabled = (): boolean =>
    (root.positionerElement() !== undefined || !root.open()) && !disabled()
  const hoverPopupElement = (): HTMLElement | undefined =>
    root.positionerElement() ?? root.viewportElement()
  const hoverInteractionsEnabled = (): boolean =>
    (hoverPopupElement() !== undefined || !root.open()) && !disabled()

  const [triggerElement, setTriggerElement] = createSignal<HTMLElement>()
  let pointerType: 'mouse' | 'touch' | 'pen' | '' = ''
  let stickIfOpen = true

  const stickIfOpenTimeout = createTimeout()
  const mutationFrame = createAnimationFrameHandle()
  const resizeFrame = createAnimationFrameHandle()
  const sizeFrame = createAnimationFrameHandle()

  let prevSize = DEFAULT_SIZE
  let skipAutoSizeSync = false

  const compositeItem: CompositeItem = {
    element: triggerElement,
    disabled,
  }

  createEffect(triggerElement, (el) => {
    if (!el) {
      return
    }
    const unregisterTrigger = root.registerTrigger(item.value, el)
    const unregisterComposite = composite?.registerItem(compositeItem)
    return () => {
      unregisterTrigger()
      unregisterComposite?.()
    }
  })

  const cancelAutoSizeReset = (force = false): void => {
    if (!force && root.popupAutoSizeResetRef.owner !== untrack(item.value)) {
      return
    }
    root.popupAutoSizeResetRef.abortController?.abort()
    root.popupAutoSizeResetRef.abortController = null
    root.popupAutoSizeResetRef.owner = null
  }

  const scheduleAutoSizeReset = (popup: HTMLElement): void => {
    cancelAutoSizeReset(true)

    const abortController = new AbortController()
    root.popupAutoSizeResetRef.abortController = abortController
    root.popupAutoSizeResetRef.owner = untrack(item.value)

    runOnceAnimationsFinish(
      popup,
      () => {
        root.popupAutoSizeResetRef.abortController = null
        root.popupAutoSizeResetRef.owner = null
        setAutoSizes(popup)
      },
      abortController.signal,
    )
  }

  const handleValueChange = (
    popup: HTMLElement,
    positioner: HTMLElement,
    currentWidth: number,
    currentHeight: number,
  ): void => {
    cancelAutoSizeReset(true)

    const { width, height } = measureWithoutFixedSizes(popup, positioner)
    const measuredWidth = width || prevSize.width
    const measuredHeight = height || prevSize.height

    let startWidth = currentWidth
    let startHeight = currentHeight
    if (startHeight === 0 || startWidth === 0) {
      startWidth = measuredWidth
      startHeight = measuredHeight
    }

    setPopupSize(popup, startWidth, startHeight)
    setPositionerSize(positioner, measuredWidth, measuredHeight)

    sizeFrame.request(() => {
      if (!untrack(isActiveItem)) {
        return
      }
      setPopupSize(popup, measuredWidth, measuredHeight)
      scheduleAutoSizeReset(popup)
    })
  }

  const handleInterruptedMutationResize = (
    popup: HTMLElement,
    positioner: HTMLElement,
    currentWidth: number,
    currentHeight: number,
  ): void => {
    sizeFrame.cancel()
    mutationFrame.cancel()
    cancelAutoSizeReset(true)

    if (currentWidth === 0 || currentHeight === 0) {
      return
    }

    setSharedFixedSize(popup, positioner, currentWidth, currentHeight)

    mutationFrame.request(() => {
      mutationFrame.request(() => {
        const { width, height } = measureWithoutFixedSizes(popup, positioner)
        const measuredWidth = width || currentWidth
        const measuredHeight = height || currentHeight

        setSharedFixedSize(popup, positioner, currentWidth, currentHeight)

        sizeFrame.request(() => {
          if (!untrack(isActiveItem)) {
            return
          }
          setSharedFixedSize(popup, positioner, measuredWidth, measuredHeight)
          scheduleAutoSizeReset(popup)
        })
      })
    })
  }

  const syncCurrentSize = (popup: HTMLElement, positioner: HTMLElement): void => {
    sizeFrame.cancel()
    cancelAutoSizeReset(true)

    const { width, height } = measureWithoutFixedSizes(popup, positioner)

    if (width === 0 || height === 0) {
      return
    }

    prevSize = { width, height }
    setAutoSizes(popup)
    setPositionerSize(positioner, width, height)
  }

  createEffect(isActiveItem, (active) => {
    if (!active) {
      mutationFrame.cancel()
      sizeFrame.cancel()
      cancelAutoSizeReset()
    }
  })

  // Reset per-open state when menu closes
  createEffect(root.open, (isOpen) => {
    if (!isOpen) {
      stickIfOpenTimeout.clear()
      mutationFrame.cancel()
      sizeFrame.cancel()
      cancelAutoSizeReset(true)
      skipAutoSizeSync = false
      pointerType = ''
    }
  })

  createEffect(root.mounted, (isMounted) => {
    if (!isMounted) {
      prevSize = DEFAULT_SIZE
    }
  })

  createEffect(root.popupElement, (popup) => {
    if (!popup || typeof ResizeObserver !== 'function') {
      return
    }
    const resizeObserver = new ResizeObserver(() => {
      prevSize = {
        width: popup.offsetWidth,
        height: popup.offsetHeight,
      }
    })
    resizeObserver.observe(popup)
    return () => {
      resizeObserver.disconnect()
    }
  })

  createEffect(
    () => ({
      isOpen: root.open(),
      active: isActiveItem(),
      popup: root.popupElement(),
      positioner: root.positionerElement(),
    }),
    ({ isOpen, active, popup, positioner }) => {
      if (!isOpen || !active || !popup || !positioner) {
        return
      }
      const win = positioner.ownerDocument.defaultView ?? window
      const releaseResize = attachEventListener(win, 'resize', () => {
        resizeFrame.request(() => syncCurrentSize(popup, positioner))
      })
      return () => {
        resizeFrame.cancel()
        releaseResize()
      }
    },
  )

  createEffect(
    () => ({
      active: isActiveItem(),
      popup: root.popupElement(),
      positioner: root.positionerElement(),
      contentEl: root.currentContentElement(),
      status: root.transitionStatus(),
    }),
    ({ active, popup, positioner, contentEl, status }) => {
      if (
        !active ||
        !popup ||
        !positioner ||
        !contentEl ||
        typeof MutationObserver !== 'function'
      ) {
        return
      }

      const mutationObserver = new MutationObserver(() => {
        if (status === 'starting' || popup.hasAttribute('data-starting-style')) {
          syncCurrentSize(popup, positioner)
          return
        }

        const popupWidth = popup.style.getPropertyValue(NavigationMenuPopupCssVars.popupWidth)
        const popupHeight = popup.style.getPropertyValue(NavigationMenuPopupCssVars.popupHeight)

        const isResizing =
          popupWidth !== '' && popupWidth !== 'auto' && popupHeight !== '' && popupHeight !== 'auto'

        if (isResizing) {
          handleInterruptedMutationResize(
            popup,
            positioner,
            popup.offsetWidth || prevSize.width,
            popup.offsetHeight || prevSize.height,
          )
        } else {
          handleValueChange(popup, positioner, prevSize.width, prevSize.height)
        }
      })

      mutationObserver.observe(contentEl, {
        childList: true,
        subtree: true,
        characterData: true,
        // `keepMounted` submenu switches update dimensions by toggling hidden
        // content rather than inserting or removing content nodes.
        attributes: true,
        attributeFilter: ['hidden'],
      })

      return () => {
        mutationObserver.disconnect()
      }
    },
  )

  createEffect(
    () => ({
      isOpen: root.open(),
      popup: root.popupElement(),
      positioner: root.positionerElement(),
      status: root.transitionStatus(),
      contentEl: root.currentContentElement(),
    }),
    ({ isOpen, popup, positioner }) => {
      if (!untrack(isActiveItem) || !isOpen || !popup || !positioner) {
        return
      }
      if (skipAutoSizeSync) {
        skipAutoSizeSync = false
        return
      }
      const { width, height } = getCssDimensions(popup)
      handleValueChange(popup, positioner, width, height)
    },
  )

  onCleanup(() => {
    mutationFrame.cancel()
    resizeFrame.cancel()
    sizeFrame.cancel()
    cancelAutoSizeReset()
    stickIfOpenTimeout.clear()
    if (untrack(isActiveItem)) {
      root.restoreOutsidePointerEvents()
    }
  })

  const getScope = (el: HTMLElement): HTMLElement | null => {
    if (untrack(root.nested) && untrack(root.positionerElement)) {
      return null
    }
    return el.closest('ul')
  }

  const resolveSafePolygonSide = (anchorEl: HTMLElement, hoverPopup: HTMLElement): Side => {
    if (untrack(root.positionerElement)) {
      return untrack(root.side)
    }
    if (untrack(root.nested)) {
      return getPlacementFromElements(anchorEl, hoverPopup)
    }
    if (untrack(root.orientation) === 'vertical') {
      return untrack(direction) === 'rtl' ? 'left' : 'right'
    }
    return 'bottom'
  }

  let lastEnterPoint: Point | undefined

  const applySafePolygonLock = (el: HTMLElement, originPointer?: Point): void => {
    if (pointerType === 'touch') {
      return
    }
    const hoverPopup = untrack(hoverPopupElement)
    if (!hoverPopup) {
      return
    }
    if (untrack(root.nested) && untrack(root.positionerElement)) {
      return
    }
    const scope = getScope(el) ?? el.ownerDocument.body
    root.blockOutsidePointerEvents(
      scope,
      el,
      hoverPopup,
      resolveSafePolygonSide(el, hoverPopup),
      originPointer ?? lastEnterPoint,
    )
  }

  const startStickIfOpenTimer = (duration = PATIENT_CLICK_THRESHOLD): void => {
    stickIfOpen = true
    stickIfOpenTimeout.start(duration, () => {
      stickIfOpen = false
    })
  }

  const handleActivation = (event: MouseEvent | KeyboardEvent): void => {
    const currentTarget = event.currentTarget as HTMLElement
    const prevTrigger = root.prevTriggerElement()
    const currentEl = untrack(triggerElement)
    const prevTriggerRect = prevTrigger?.getBoundingClientRect()

    if (untrack(root.mounted) && prevTriggerRect && currentEl) {
      const nextTriggerRect = currentEl.getBoundingClientRect()
      const orientation = untrack(root.orientation)

      if (orientation === 'horizontal' && nextTriggerRect.left !== prevTriggerRect.left) {
        root.setActivationDirection(nextTriggerRect.left > prevTriggerRect.left ? 'right' : 'left')
      } else if (orientation === 'vertical' && nextTriggerRect.top !== prevTriggerRect.top) {
        root.setActivationDirection(nextTriggerRect.top > prevTriggerRect.top ? 'down' : 'up')
      }
    }

    const currentValue = untrack(root.value)
    const hasCurrentValue = currentValue !== undefined && currentValue !== null
    const itemVal = untrack(item.value)

    // Reset the open reason when the active item changes via hover so that
    // `click` -> `hover` on new trigger -> `hover` back to old trigger doesn't
    // cause the popup to remain stuck open when leaving the old trigger.
    if (event.type !== 'click' && hasCurrentValue) {
      root.setOpenReason(REASONS.triggerHover)
    }

    if (pointerType === 'touch' && event.type !== 'click') {
      return
    }

    // Keyboard open events reach this activation path after `onKeyDown` has already set
    // the value with the `listNavigation` reason.
    if (hasCurrentValue && event.type !== 'keydown') {
      root.setValue(
        itemVal,
        createChangeEventDetails(
          event.type === 'mouseenter' ? REASONS.triggerHover : REASONS.triggerPress,
          event,
          currentTarget,
        ),
      )
    }

    const hoverPopup = untrack(hoverPopupElement)
    if (
      event.type === 'mouseenter' &&
      pointerType !== 'touch' &&
      (!untrack(root.nested) || !untrack(root.positionerElement)) &&
      hoverPopup
    ) {
      const applyPointerEventsMutation = () => {
        applySafePolygonLock(currentTarget, lastEnterPoint)
      }

      if (hasCurrentValue && currentValue !== itemVal) {
        queueMicrotask(applyPointerEventsMutation)
      } else {
        applyPointerEventsMutation()
      }
    }
  }

  const handleOpenEvent = (event: MouseEvent | KeyboardEvent): void => {
    if (untrack(disabled)) {
      return
    }

    const popup = untrack(root.popupElement)
    const positioner = untrack(root.positionerElement)

    if (!popup || !positioner) {
      handleActivation(event)
      return
    }

    const { width, height } = getCssDimensions(popup)
    const currentValue = untrack(root.value)
    const itemVal = untrack(item.value)
    const shouldSkipAutoSizeSync =
      currentValue !== undefined &&
      currentValue !== null &&
      currentValue !== itemVal &&
      (event.type === 'click' || pointerType !== 'touch')

    handleActivation(event)

    if (shouldSkipAutoSizeSync) {
      skipAutoSizeSync = true
    }

    handleValueChange(popup, positioner, width, height)
  }

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    focusableWhenDisabled: () => true,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string' ? props.tabindex : 0,
    type: () =>
      props.type === 'button' || props.type === 'submit' || props.type === 'reset'
        ? props.type
        : undefined,
  })

  const handlePointerEnter = (event: PointerEvent): void => {
    pointerType = event.pointerType as 'mouse' | 'touch' | 'pen' | ''
  }

  const handlePointerDown = (event: PointerEvent): void => {
    pointerType = event.pointerType as 'mouse' | 'touch' | 'pen' | ''
    root.restoreOutsidePointerEvents()
  }

  const handleMouseEnter = (event: MouseEvent): void => {
    if (untrack(disabled) || !untrack(hoverInteractionsEnabled) || pointerType === 'touch') {
      return
    }
    const el = event.currentTarget as HTMLElement
    lastEnterPoint =
      event.clientX !== 0 || event.clientY !== 0 ? [event.clientX, event.clientY] : undefined
    root.cancelHoverClose()

    const alreadyOpen = untrack(root.open)
    const itemVal = untrack(item.value)

    if (alreadyOpen) {
      if (untrack(root.value) !== itemVal) {
        startStickIfOpenTimer()
      }
      handleOpenEvent(event)
      return
    }

    const delayMs =
      untrack(root.mounted) && untrack(root.positionerElement) ? 0 : untrack(root.delay)
    root.scheduleHoverOpen(itemVal, delayMs, event, el)
    if (delayMs <= 0) {
      startStickIfOpenTimer()
      applySafePolygonLock(el, lastEnterPoint)
    } else {
      startStickIfOpenTimer(delayMs + PATIENT_CLICK_THRESHOLD)
    }
  }

  // Apply safe-polygon lock right after hover opens the popup
  createEffect(
    () => ({
      active: isActiveItem(),
      reason: root.openReason(),
      el: triggerElement(),
      floating: hoverPopupElement(),
    }),
    ({ active, reason, el, floating }) => {
      if (active && reason === REASONS.triggerHover && el && floating) {
        applySafePolygonLock(el)
      }
    },
  )

  const handleMouseLeave = (event: MouseEvent): void => {
    root.cancelHoverOpen()
    if (!untrack(root.open)) {
      root.restoreOutsidePointerEvents()
      return
    }
    if (!untrack(isActiveItem) || !untrack(interactionsEnabled)) {
      return
    }
    const related = event.relatedTarget
    const popupEl = untrack(root.popupElement)
    const positionerEl = untrack(root.positionerElement)
    const viewportEl = untrack(root.viewportElement)
    if (
      isNode(related) &&
      ((popupEl && containsComposed(popupEl, related)) ||
        (positionerEl && containsComposed(positionerEl, related)) ||
        (viewportEl && containsComposed(viewportEl, related)) ||
        root.descendantContains(related) ||
        (isElement(related) && related.closest(`[${NAVIGATION_MENU_TRIGGER_IDENTIFIER}]`)))
    ) {
      return
    }
    if (untrack(root.openReason) === REASONS.triggerHover) {
      root.scheduleHoverClose(untrack(root.closeDelay), event, event.currentTarget as HTMLElement)
    }
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, (ev) => {
      const el = ev.currentTarget as HTMLElement
      const itemVal = untrack(item.value)
      root.cancelHoverOpen()
      root.cancelHoverClose()

      if (untrack(isActiveItem)) {
        if (!untrack(interactionsEnabled)) {
          return
        }
        if (untrack(root.openReason) === REASONS.triggerHover && stickIfOpen) {
          return
        }
        root.setValue(null, createChangeEventDetails(REASONS.triggerPress, ev, el))
        pointerType = ''
        return
      }

      stickIfOpen = false
      stickIfOpenTimeout.clear()

      if (untrack(root.open)) {
        handleOpenEvent(ev)
      } else {
        root.setValue(itemVal, createChangeEventDetails(REASONS.triggerPress, ev, el))
        handleOpenEvent(ev)
      }
    })
  }

  const handleFocus = (): void => {
    if (composite && !untrack(disabled)) {
      const idx = untrack(composite.items).indexOf(compositeItem)
      if (idx > -1) {
        composite.setActiveIndex(idx)
      }
    }
    if (untrack(isActiveItem)) {
      root.setViewportInert(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    button.handleKeyDown(event)
    // For nested (submenu) triggers, don't intercept arrow keys that are used for
    // navigation in the parent content. The arrow keys should be handled by the
    // parent's CompositeRoot for navigating between items.
    if (untrack(disabled) || untrack(root.nested)) {
      return
    }

    const orientation = untrack(root.orientation)
    const verticalOpenKey = untrack(direction) === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const openHorizontal = orientation === 'horizontal' && event.key === 'ArrowDown'
    const openVertical = orientation === 'vertical' && event.key === verticalOpenKey

    if (openHorizontal || openVertical) {
      stickIfOpen = false
      root.setValue(
        untrack(item.value),
        createChangeEventDetails(REASONS.listNavigation, event, event.currentTarget as Element),
      )
      handleOpenEvent(event)
      event.preventDefault()
      event.stopPropagation()
    }
  }

  const handleKeyUp = (event: KeyboardEvent): void => {
    button.handleKeyUp(event)
  }

  const state = (): NavigationMenuTriggerState => ({
    open: isActiveItem(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'disabled',
    'nativeButton',
    'type',
    'tabindex',
    'render',
    'class',
    'style',
    'ref',
    'onClick',
    'onMouseEnter',
    'onMouseLeave',
    'onPointerEnter',
    'onPointerDown',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <>
      <Render
        type={button.type()}
        disabled={button.disabled()}
        role={button.role()}
        tabindex={button.tabIndex()}
        aria-disabled={button.ariaDisabled()}
        aria-expanded={isActiveItem() ? 'true' : 'false'}
        aria-controls={isActiveItem() ? root.popupElement()?.id : undefined}
        data-popup-open={isActiveItem() ? '' : undefined}
        data-pressed={isActiveItem() ? '' : undefined}
        data-disabled={button.dataDisabled()}
        {...{ [NAVIGATION_MENU_TRIGGER_IDENTIFIER]: '' }}
        {...rest}
        ref={[props.ref, (el) => setTriggerElement(el as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onClick={composeHandlers(props.onClick, handleClick) as ElementPropsOf<'button'>['onClick']}
        onMouseEnter={
          composeHandlers(
            props.onMouseEnter,
            handleMouseEnter,
          ) as ElementPropsOf<'button'>['onMouseEnter']
        }
        onMouseLeave={
          composeHandlers(
            props.onMouseLeave,
            handleMouseLeave,
          ) as ElementPropsOf<'button'>['onMouseLeave']
        }
        onPointerEnter={
          composeHandlers(
            props.onPointerEnter,
            handlePointerEnter,
          ) as ElementPropsOf<'button'>['onPointerEnter']
        }
        onPointerDown={
          composeHandlers(
            props.onPointerDown,
            handlePointerDown,
          ) as ElementPropsOf<'button'>['onPointerDown']
        }
        onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'button'>['onFocus']}
        onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'button'>['onBlur']}
        onKeyDown={
          composeHandlers(props.onKeyDown, handleKeyDown) as ElementPropsOf<'button'>['onKeyDown']
        }
        onKeyUp={composeHandlers(props.onKeyUp, handleKeyUp) as ElementPropsOf<'button'>['onKeyUp']}
      />
      <Show when={isActiveItem()}>
        <span
          tabindex={0}
          aria-hidden="true"
          {...{ [FOCUS_GUARD_ATTR]: '' }}
          style={VISUALLY_HIDDEN_STYLE}
          ref={(node) => {
            root.beforeOutsideRef.current = node
          }}
          onFocus={(event) => {
            const hoverPopup = untrack(hoverPopupElement)
            if (hoverPopup && isOutsideFocusEvent(event, hoverPopup)) {
              root.beforeInsideRef.current?.focus()
            } else {
              getPreviousTabbable(untrack(triggerElement))?.focus()
            }
          }}
        />
        <span aria-owns={root.viewportElement()?.id} style={VISUALLY_HIDDEN_STYLE} />
        <span
          tabindex={0}
          aria-hidden="true"
          {...{ [FOCUS_GUARD_ATTR]: '' }}
          style={VISUALLY_HIDDEN_STYLE}
          ref={(node) => {
            root.afterOutsideRef.current = node
          }}
          onFocus={(event) => {
            const hoverPopup = untrack(hoverPopupElement)
            if (hoverPopup && isOutsideFocusEvent(event, hoverPopup)) {
              root.setViewportInert(false)
              flush()
              const target = root.afterInsideRef.current ?? untrack(triggerElement)
              target?.focus()
            } else {
              let nextTabbable = getNextTabbable(untrack(triggerElement))

              if (
                untrack(root.nested) &&
                !untrack(root.positionerElement) &&
                hoverPopup &&
                nextTabbable &&
                containsComposed(hoverPopup, nextTabbable)
              ) {
                nextTabbable = getTabbableNearElement(root.afterInsideRef.current, 1)
              }

              nextTabbable?.focus()

              const rootEl = untrack(root.rootElement)
              if (
                (!untrack(root.nested) || untrack(root.positionerElement)) &&
                (!nextTabbable || !rootEl || !containsComposed(rootEl, nextTabbable))
              ) {
                root.setValue(null, createChangeEventDetails(REASONS.focusOut, event))
              }
            }
          }}
        />
      </Show>
    </>
  )
}

export namespace NavigationMenuTrigger {
  export type State = NavigationMenuTriggerState
  export type Props = NavigationMenuTriggerProps
}
