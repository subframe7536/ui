import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, flush, omit, onCleanup, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import type { CompositeItem } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isElement, isNode } from '../../internals/overlay/dom'
import type { Point } from '../../internals/overlay/safe-polygon'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  NativeButtonProps,
  Side,
} from '../../internals/types'
import { useNavigationMenuItemContext } from '../item/NavigationMenuItemContext'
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
import { useFocusOutClose } from '../utils/useFocusOutClose'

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
  const nativeButton = (): boolean => props.nativeButton ?? true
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

  // Reset per-open state when menu closes
  createEffect(root.open, (isOpen) => {
    if (!isOpen) {
      stickIfOpenTimeout.clear()
      pointerType = ''
    }
  })

  onCleanup(() => {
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
          event.type === 'mouseenter' || event.type === 'mousemove'
            ? REASONS.triggerHover
            : REASONS.triggerPress,
          event,
          currentTarget,
        ),
      )
    }

    const hoverPopup = untrack(hoverPopupElement)
    if (
      (event.type === 'mouseenter' || event.type === 'mousemove') &&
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
    handleActivation(event)
  }

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    focusableWhenDisabled: () => true,
    tabIndex: () => (props.tabindex === false ? undefined : props.tabindex) ?? 0,
    type: () => props.type,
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
      const currentTarget = event.currentTarget as HTMLElement
      const hoverPopup = untrack(hoverPopupElement)
      if (hoverPopup && pointerType !== 'touch') {
        root.startHoverSafePolygon(
          currentTarget,
          hoverPopup,
          resolveSafePolygonSide(currentTarget, hoverPopup),
          event,
          untrack(root.closeDelay),
        )
      } else {
        root.restoreOutsidePointerEvents()
        root.scheduleHoverClose(untrack(root.closeDelay), event, currentTarget)
      }
    }
  }

  const handleMouseMove = (event: MouseEvent): void => {
    if (untrack(disabled) || !untrack(hoverInteractionsEnabled) || pointerType === 'touch') {
      return
    }
    if (untrack(root.open) && !untrack(isActiveItem)) {
      lastEnterPoint =
        event.clientX !== 0 || event.clientY !== 0 ? [event.clientX, event.clientY] : undefined
      root.cancelHoverClose()
      startStickIfOpenTimer()
      handleOpenEvent(event)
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

  const state: NavigationMenuTriggerState = {
    get open() {
      return isActiveItem()
    },
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(
    props,
    'disabled',
    'nativeButton',
    'type',
    'tabindex',
    'ref',
    'onClick',
    'onMouseEnter',
    'onMouseLeave',
    'onMouseMove',
    'onPointerEnter',
    'onPointerDown',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <>
      <Render
        defaultTag="button"
        state={state}
        type={button.type()}
        disabled={button.disabled()}
        role={button.role()}
        tabindex={button.tabIndex()}
        aria-disabled={button.ariaDisabled()}
        aria-expanded={isActiveItem() ? 'true' : 'false'}
        aria-controls={isActiveItem() ? root.popupElement()?.id : undefined}
        data-popup-open={isActiveItem()}
        data-pressed={isActiveItem()}
        data-disabled={button.dataDisabled()}
        {...{ [NAVIGATION_MENU_TRIGGER_IDENTIFIER]: '' }}
        {...rest}
        ref={[props.ref, (el) => setTriggerElement(el as HTMLElement)]}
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
        onMouseMove={
          composeHandlers(
            props.onMouseMove,
            handleMouseMove,
          ) as ElementPropsOf<'button'>['onMouseMove']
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
            root.setBeforeOutsideElement(node)
          }}
          onFocus={(event) => {
            const hoverPopup = untrack(hoverPopupElement)
            if (hoverPopup && isOutsideFocusEvent(event, hoverPopup)) {
              root.getBeforeInsideElement()?.focus()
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
            root.setAfterOutsideElement(node)
          }}
          onFocus={(event) => {
            const hoverPopup = untrack(hoverPopupElement)
            if (hoverPopup && isOutsideFocusEvent(event, hoverPopup)) {
              root.setViewportInert(false)
              flush()
              const target = root.getAfterInsideElement() ?? untrack(triggerElement)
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
                nextTabbable = getTabbableNearElement(root.getAfterInsideElement(), 1)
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
