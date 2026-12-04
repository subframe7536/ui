import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import type { CompositeItem } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isElement, isNode } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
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
  getAdjacentTabbable,
  isOutsideFocusEvent,
} from '../utils/focusGuards'
import { isOutsideMenuEvent } from '../utils/isOutsideMenuEvent'

function measureElementSize(element: HTMLElement): { width: number; height: number } {
  const width = element.offsetWidth || element.getBoundingClientRect().width || 0
  const height = element.offsetHeight || element.getBoundingClientRect().height || 0
  return { width, height }
}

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

  const disabled = (): boolean => Boolean(props.disabled)
  const nativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)
  const isActiveItem = (): boolean => root.open() && root.value() === item.value()

  const [triggerElement, setTriggerElement] = createSignal<HTMLElement>()
  const [pointerType, setPointerType] = createSignal<'mouse' | 'touch' | 'pen' | ''>('')
  const [stickIfOpen, setStickIfOpen] = createSignal(false)

  const stickIfOpenTimeout = createTimeout()

  const compositeItem: CompositeItem = {
    element: triggerElement,
    disabled,
  }

  createEffect(triggerElement, (el) => {
    if (!el || !composite) {
      return
    }
    return composite.registerItem(compositeItem)
  })

  // Track active trigger element in root context
  createEffect(
    () => ({ active: isActiveItem(), el: triggerElement() }),
    ({ active, el }) => {
      if (active && el) {
        root.setActiveTriggerElement(el)
        root.setPrevTriggerElement(el)
      }
    },
  )

  // Reset per-open state when menu closes
  createEffect(root.open, (isOpen) => {
    if (!isOpen) {
      stickIfOpenTimeout.clear()
      setStickIfOpen(false)
      setPointerType('')
    }
  })

  // Sync popup and positioner CSS dimension variables when active
  const syncPopupDimensions = (popup: HTMLElement, positioner: HTMLElement): void => {
    popup.style.removeProperty(NavigationMenuPopupCssVars.popupWidth)
    popup.style.removeProperty(NavigationMenuPopupCssVars.popupHeight)
    const { width, height } = measureElementSize(popup)
    if (width > 0 || height > 0) {
      popup.style.setProperty(NavigationMenuPopupCssVars.popupWidth, `${width}px`)
      popup.style.setProperty(NavigationMenuPopupCssVars.popupHeight, `${height}px`)
      positioner.style.setProperty(NavigationMenuPositionerCssVars.positionerWidth, `${width}px`)
      positioner.style.setProperty(NavigationMenuPositionerCssVars.positionerHeight, `${height}px`)
    }
  }

  createEffect(
    () => ({
      active: isActiveItem(),
      isOpen: root.open(),
      popup: root.popupElement(),
      positioner: root.positionerElement(),
    }),
    ({ active, isOpen, popup, positioner }) => {
      if (!active || !isOpen || !popup || !positioner) {
        return
      }
      syncPopupDimensions(popup, positioner)

      const win = positioner.ownerDocument.defaultView ?? window
      const releaseResize = attachEventListener(win, 'resize', () => {
        syncPopupDimensions(popup, positioner)
      })

      let observer: MutationObserver | undefined
      const contentEl = root.currentContentElement()
      if (contentEl && typeof MutationObserver === 'function') {
        observer = new MutationObserver(() => {
          syncPopupDimensions(popup, positioner)
        })
        observer.observe(contentEl, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['hidden'],
        })
      }

      return () => {
        releaseResize()
        observer?.disconnect()
      }
    },
  )

  onCleanup(() => {
    stickIfOpenTimeout.clear()
    if (untrack(isActiveItem)) {
      root.restoreOutsidePointerEvents()
    }
  })

  const updateActivationDirection = (): void => {
    const prevTrigger = root.prevTriggerElement()
    const currentEl = untrack(triggerElement)
    if (!untrack(root.mounted) || !prevTrigger || !currentEl || prevTrigger === currentEl) {
      return
    }
    const prevRect = prevTrigger.getBoundingClientRect()
    const nextRect = currentEl.getBoundingClientRect()
    const orientation = untrack(root.orientation)

    if (orientation === 'horizontal' && nextRect.left !== prevRect.left) {
      root.setActivationDirection(nextRect.left > prevRect.left ? 'right' : 'left')
    } else if (orientation === 'vertical' && nextRect.top !== prevRect.top) {
      root.setActivationDirection(nextRect.top > prevRect.top ? 'down' : 'up')
    }
  }

  const getScopeElement = (el: HTMLElement): HTMLElement => {
    const closestList = el.closest('ul')
    return closestList ?? el.ownerDocument.body
  }

  const applySafePolygonLock = (el: HTMLElement): void => {
    if (untrack(pointerType) === 'touch') {
      return
    }
    const hoverPopup = untrack(root.positionerElement) ?? untrack(root.viewportElement)
    if (!hoverPopup) {
      return
    }
    if (untrack(root.nested) && untrack(root.positionerElement)) {
      return
    }
    const scope = getScopeElement(el)
    root.blockOutsidePointerEvents(scope, el, hoverPopup)
  }

  const startStickIfOpenTimer = (): void => {
    setStickIfOpen(true)
    stickIfOpenTimeout.start(PATIENT_CLICK_THRESHOLD, () => {
      setStickIfOpen(false)
    })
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
    setPointerType(event.pointerType as 'mouse' | 'touch' | 'pen' | '')
  }

  const handlePointerDown = (event: PointerEvent): void => {
    setPointerType(event.pointerType as 'mouse' | 'touch' | 'pen' | '')
    root.restoreOutsidePointerEvents()
  }

  const handleMouseEnter = (event: MouseEvent): void => {
    if (untrack(disabled) || untrack(pointerType) === 'touch') {
      return
    }
    const el = event.currentTarget as HTMLElement
    root.cancelHoverClose()

    const alreadyOpen = untrack(root.open)
    const itemVal = untrack(item.value)

    if (alreadyOpen) {
      if (untrack(root.value) !== itemVal) {
        updateActivationDirection()
        startStickIfOpenTimer()
        root.setValue(itemVal, createChangeEventDetails(REASONS.triggerHover, event, el))
        queueMicrotask(() => applySafePolygonLock(el))
      } else {
        applySafePolygonLock(el)
      }
      return
    }

    const delayMs = untrack(root.delay)
    root.scheduleHoverOpen(itemVal, delayMs, event, el)
    if (delayMs <= 0) {
      startStickIfOpenTimer()
      applySafePolygonLock(el)
    } else {
      // Mark stickIfOpen once opened via hover
      setStickIfOpen(true)
      stickIfOpenTimeout.start(delayMs + PATIENT_CLICK_THRESHOLD, () => {
        setStickIfOpen(false)
      })
    }
  }

  // Apply safe-polygon lock right after hover opens the popup
  createEffect(
    () => ({
      active: isActiveItem(),
      reason: root.openReason(),
      el: triggerElement(),
      floating: root.positionerElement() ?? root.viewportElement(),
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
    if (!untrack(isActiveItem)) {
      return
    }
    const related = event.relatedTarget
    const popupEl = untrack(root.popupElement)
    const viewportEl = untrack(root.viewportElement)
    if (
      isNode(related) &&
      ((popupEl && containsComposed(popupEl, related)) ||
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
        if (untrack(stickIfOpen)) {
          return
        }
        root.setValue(null, createChangeEventDetails(REASONS.triggerPress, ev, el))
        setPointerType('')
        return
      }

      updateActivationDirection()
      setStickIfOpen(false)
      stickIfOpenTimeout.clear()
      root.setValue(itemVal, createChangeEventDetails(REASONS.triggerPress, ev, el))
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
    if (untrack(disabled) || untrack(root.nested)) {
      return
    }

    const orientation = untrack(root.orientation)
    const verticalOpenKey = untrack(direction) === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const openHorizontal = orientation === 'horizontal' && event.key === 'ArrowDown'
    const openVertical = orientation === 'vertical' && event.key === verticalOpenKey

    if (openHorizontal || openVertical) {
      event.preventDefault()
      event.stopPropagation()
      const itemVal = untrack(item.value)
      if (untrack(root.value) !== itemVal) {
        updateActivationDirection()
        setStickIfOpen(false)
        root.setValue(
          itemVal,
          createChangeEventDetails(REASONS.listNavigation, event, event.currentTarget as Element),
        )
      }
    }
  }

  const handleKeyUp = (event: KeyboardEvent): void => {
    button.handleKeyUp(event)
  }

  const handleBlur = (event: FocusEvent): void => {
    const positionerEl = untrack(root.positionerElement)
    const popupEl = untrack(root.popupElement)
    if (
      positionerEl &&
      popupEl &&
      isOutsideMenuEvent(
        {
          currentTarget: event.currentTarget as HTMLElement | null,
          relatedTarget: event.relatedTarget,
        },
        {
          popupElement: popupEl,
          rootElement: untrack(root.rootElement),
          descendantContains: root.descendantContains,
        },
      )
    ) {
      root.setValue(null, createChangeEventDetails(REASONS.focusOut, event))
    }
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
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (p: Record<string, unknown>, s: NavigationMenuTriggerState) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  const referenceElement = () => root.positionerElement() ?? root.viewportElement()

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
            const refEl = untrack(referenceElement)
            if (refEl && isOutsideFocusEvent(event, refEl)) {
              root.beforeInsideRef.current?.focus()
            } else {
              getAdjacentTabbable(untrack(triggerElement), -1)?.focus()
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
            const refEl = untrack(referenceElement)
            if (refEl && isOutsideFocusEvent(event, refEl)) {
              root.setViewportInert(false)
              const target = root.afterInsideRef.current ?? untrack(triggerElement)
              target?.focus()
            } else {
              const nextTabbable = getAdjacentTabbable(untrack(triggerElement), 1)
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
