import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import { containsComposed, getActiveElement, isHTMLElement } from '../../internals/overlay/dom'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import { createTransitionStatus } from '../../internals/transition-status'
import type {
  TransitionStatus,
  TransitionStatusController,
} from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import * as NavigationMenuPositionerCssVars from '../positioner/NavigationMenuPositionerCssVars'
import { CLOSE_DELAY, OPEN_DELAY } from '../utils/constants'
import { setSharedFixedSize } from '../utils/setSharedFixedSize'

import {
  NavigationMenuRootProvider,
  useOptionalNavigationMenuRootContext,
} from './NavigationMenuRootContext'
import type {
  NavigationMenuActivationDirection,
  NavigationMenuChildNode,
  NavigationMenuPopupAutoSizeResetState,
  NavigationMenuRootContextValue,
} from './NavigationMenuRootContext'

const blockedReturnFocusReasons = new Set<string>([
  REASONS.triggerHover,
  REASONS.outsidePress,
  REASONS.focusOut,
])

function getPositionerFixedSize(positionerElement: HTMLElement) {
  const width =
    Number.parseFloat(
      positionerElement.style.getPropertyValue(NavigationMenuPositionerCssVars.positionerWidth),
    ) || 0
  const height =
    Number.parseFloat(
      positionerElement.style.getPropertyValue(NavigationMenuPositionerCssVars.positionerHeight),
    ) || 0

  if (width <= 0 || height <= 0) {
    return null
  }

  return { width, height }
}

export interface NavigationMenuRootState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open.
   */
  open: boolean
  /**
   * Whether the navigation menu is nested.
   */
  nested: boolean
}

export interface NavigationMenuRootActions {
  unmount: () => void
  close: () => void
}

export type NavigationMenuRootChangeEventReason =
  | typeof REASONS.triggerPress
  | typeof REASONS.triggerHover
  | typeof REASONS.outsidePress
  | typeof REASONS.listNavigation
  | typeof REASONS.focusOut
  | typeof REASONS.escapeKey
  | typeof REASONS.linkPress
  | typeof REASONS.imperativeAction
  | typeof REASONS.none

export type NavigationMenuRootChangeEventDetails =
  BaseUIChangeEventDetails<NavigationMenuRootChangeEventReason> & {
    /** Prevents the popup from unmounting until the `unmount` action is called. */
    preventUnmountOnClose: () => void
  }

export interface NavigationMenuRootProps<Value = any> extends BaseUIComponentProps<
  'nav',
  NavigationMenuRootState
> {
  /**
   * A ref to imperative actions.
   * - `unmount`: Ends the closing phase of the navigation menu popup after an externally controlled closing animation finishes.
   * Call `preventUnmountOnClose()` in `onValueChange` first, otherwise the navigation menu popup completes closing on its own.
   * Whether it leaves the DOM is decided by `keepMounted` on the portal.
   * - `close`: Closes the navigation menu imperatively when called.
   */
  actionsRef?:
    | ((actions: NavigationMenuRootActions) => void)
    | { current: NavigationMenuRootActions | null }
    | undefined
  /**
   * Event handler called after any animations complete when the navigation menu is closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * The controlled value of the navigation menu item that should be currently open.
   * When non-nullish, the menu will be open. When nullish, the menu will be closed.
   *
   * To render an uncontrolled navigation menu, use the `defaultValue` prop instead.
   * @default null
   */
  value?: Value | null | undefined
  /**
   * The uncontrolled value of the item that should be initially selected.
   *
   * To render a controlled navigation menu, use the `value` prop instead.
   * @default null
   */
  defaultValue?: Value | null | undefined
  /**
   * Callback fired when the value changes.
   */
  onValueChange?:
    | ((value: Value | null, eventDetails: NavigationMenuRootChangeEventDetails) => void)
    | undefined
  /**
   * How long to wait before opening the navigation popup. Specified in milliseconds.
   * @default 50
   */
  delay?: number | undefined
  /**
   * How long to wait before closing the navigation popup. Specified in milliseconds.
   * @default 50
   */
  closeDelay?: number | undefined
  /**
   * The orientation of the navigation menu.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical' | undefined
}

/**
 * Groups all parts of the navigation menu.
 * Renders a `<nav>` element at the root, or `<div>` element when nested.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuRoot<Value = any>(
  props: NavigationMenuRootProps<Value>,
): JSX.Element {
  const parentRootContext = useOptionalNavigationMenuRootContext()
  const nested = () => parentRootContext !== undefined && parentRootContext !== null

  const delay = () => props.delay ?? OPEN_DELAY
  const closeDelay = () => props.closeDelay ?? CLOSE_DELAY
  const orientation = () => props.orientation ?? 'horizontal'

  const [value, setValueControllable] = createControllableValue<
    Value | null,
    NavigationMenuRootChangeEventDetails
  >({
    value: () => props.value,
    defaultValue: () => (props.defaultValue !== undefined ? props.defaultValue : null),
    onChange(nextValue, eventDetails) {
      props.onValueChange?.(nextValue, eventDetails)
    },
  })

  // Derive open state from value being non-nullish
  const open = () => value() !== undefined && value() !== null

  const [rootElement, setRootElement] = createSignal<HTMLElement>()
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement>()
  const [popupElement, setPopupElement] = createSignal<HTMLElement>()
  const [viewportElement, setViewportElement] = createSignal<HTMLElement>()
  const [viewportTargetElement, setViewportTargetElement] = createSignal<HTMLElement>()
  const [activeTriggerElement, setActiveTriggerElement] = createSignal<HTMLElement>()
  const [activationDirection, setActivationDirection] =
    createSignal<NavigationMenuActivationDirection>(null)
  const [viewportInert, setViewportInert] = createSignal(false)
  const [side, setSide] = createSignal<Side>('bottom')
  const [align, setAlign] = createSignal<Align>('center')
  const [openReason, setOpenReason] = createSignal<NavigationMenuRootChangeEventReason>()

  let closeReason: NavigationMenuRootChangeEventReason | undefined
  let prevTriggerEl: Element | null | undefined = null
  let currentContentEl: HTMLDivElement | null = null

  const beforeInsideRef: { current: HTMLSpanElement | null } = { current: null }
  const afterInsideRef: { current: HTMLSpanElement | null } = { current: null }
  const beforeOutsideRef: { current: HTMLSpanElement | null } = { current: null }
  const afterOutsideRef: { current: HTMLSpanElement | null } = { current: null }
  const popupAutoSizeResetRef: NavigationMenuPopupAutoSizeResetState = {
    abortController: null,
    owner: null,
  }

  const [preventUnmountOnClose, setPreventUnmountOnClose] = createSignal(false)
  const [forceUnmounted, setForceUnmounted] = createSignal(false)

  const baseTransition = createTransitionStatus({
    open,
    onOpenChangeComplete(nextOpen) {
      if (nextOpen) {
        props.onOpenChangeComplete?.(true)
      }
    },
  })

  const mounted = (): boolean => {
    if (forceUnmounted() && !open()) {
      return false
    }
    if (!open() && preventUnmountOnClose()) {
      return true
    }
    return baseTransition.mounted()
  }

  const transitionStatus = (): TransitionStatus => {
    if (!open() && preventUnmountOnClose() && !forceUnmounted()) {
      return 'ending'
    }
    return baseTransition.transitionStatus()
  }

  const transition: TransitionStatusController = {
    mounted,
    transitionStatus,
    dataAttrs: {
      get 'data-open'() {
        return open() ? '' : undefined
      },
      get 'data-closed'() {
        return open() ? undefined : ''
      },
      get 'data-starting-style'() {
        return transitionStatus() === 'starting' ? '' : undefined
      },
      get 'data-ending-style'() {
        return transitionStatus() === 'ending' ? '' : undefined
      },
    },
    registerElement: baseTransition.registerElement,
  }

  const runUnmountCleanup = (): void => {
    const rootEl = untrack(rootElement)
    const popupEl = untrack(popupElement)
    const doc = rootEl?.ownerDocument ?? popupEl?.ownerDocument ?? document
    const activeEl = getActiveElement(doc)

    const isReturnFocusBlocked = closeReason ? blockedReturnFocusReasons.has(closeReason) : false

    if (
      !isReturnFocusBlocked &&
      isHTMLElement(prevTriggerEl) &&
      (activeEl === doc.body ||
        (popupEl !== undefined &&
          popupEl !== null &&
          activeEl !== undefined &&
          activeEl !== null &&
          containsComposed(popupEl, activeEl)))
    ) {
      try {
        prevTriggerEl.focus({ preventScroll: true })
      } catch {
        prevTriggerEl.focus()
      }
      prevTriggerEl = undefined
    }

    props.onOpenChangeComplete?.(false)
    setActivationDirection(null)
    currentContentEl = null
    closeReason = undefined
  }

  let prevMounted = untrack(mounted)
  createEffect(mounted, (isMounted) => {
    if (prevMounted && !isMounted) {
      runUnmountCleanup()
    }
    prevMounted = isMounted
  })

  // Reset forceUnmounted / preventUnmountOnClose when reopening
  createEffect(open, (isOpen) => {
    if (isOpen) {
      setForceUnmounted(false)
      setPreventUnmountOnClose(false)
    } else {
      setActivationDirection(null)
    }
  })

  // Preserve last fixed positioner size when closing so exit transitions animate from a stable size
  createEffect(
    () => ({ isOpen: open(), popup: popupElement(), positioner: positionerElement() }),
    ({ isOpen, popup, positioner }) => {
      if (isOpen || !popup || !positioner) {
        return
      }
      const closeTransitionSize = getPositionerFixedSize(positioner)
      if (!closeTransitionSize) {
        return
      }
      setSharedFixedSize(popup, positioner, closeTransitionSize.width, closeTransitionSize.height)
    },
  )

  createEffect(value, () => {
    setViewportInert(false)
  })

  // Register viewportTargetElement with transition controller when present
  createEffect(viewportTargetElement, (node) => {
    if (!node) {
      return
    }
    return baseTransition.registerElement(node)
  })

  // Overlay stack registration for Escape and outside-press layering
  const layerEntry: OverlayStackEntry = {
    contentElement: () => untrack(() => popupElement() ?? viewportElement()),
    triggerElement: () => untrack(() => activeTriggerElement() ?? rootElement()),
  }

  createEffect(open, (isOpen) => {
    if (!isOpen) {
      return
    }
    return pushOverlayLayer(layerEntry)
  })

  // Nested child roots tracking
  const childRoots = new Set<NavigationMenuChildNode>()

  const registerChildRoot = (child: NavigationMenuChildNode): (() => void) => {
    childRoots.add(child)
    return () => {
      childRoots.delete(child)
    }
  }

  const descendantContains = (target: Node | null): boolean => {
    if (!target) {
      return false
    }
    for (const child of childRoots) {
      if (child.contains(target)) {
        return true
      }
    }
    return false
  }

  const hasOpenChild = (): boolean => {
    for (const child of childRoots) {
      if (child.isOpen()) {
        return true
      }
    }
    return false
  }

  if (parentRootContext) {
    const selfNode: NavigationMenuChildNode = {
      contains(target: Node) {
        const rootEl = untrack(rootElement)
        const popupEl = untrack(popupElement)
        const viewportEl = untrack(viewportElement)
        return Boolean(
          (rootEl && containsComposed(rootEl, target)) ||
          (popupEl && containsComposed(popupEl, target)) ||
          (viewportEl && containsComposed(viewportEl, target)) ||
          descendantContains(target),
        )
      },
      isOpen: () => untrack(open),
    }
    const unregister = parentRootContext.registerChildRoot(selfNode)
    onCleanup(unregister)
  }

  // Hover open/close & safe-polygon pointer-events management
  const hoverOpenTimeout = createTimeout()
  const hoverCloseTimeout = createTimeout()

  let blockedScopeEl: HTMLElement | null = null
  let blockedTriggerEl: HTMLElement | null = null
  let blockedFloatingEl: HTMLElement | null = null

  const restoreOutsidePointerEvents = (): void => {
    if (blockedScopeEl) {
      blockedScopeEl.style.pointerEvents = ''
      blockedScopeEl = null
    }
    if (blockedTriggerEl) {
      blockedTriggerEl.style.pointerEvents = ''
      blockedTriggerEl = null
    }
    if (blockedFloatingEl) {
      blockedFloatingEl.style.pointerEvents = ''
      blockedFloatingEl = null
    }
  }

  const blockOutsidePointerEvents = (
    scopeElement: HTMLElement,
    triggerEl: HTMLElement,
    floatingEl: HTMLElement,
  ): void => {
    restoreOutsidePointerEvents()
    blockedScopeEl = scopeElement
    blockedTriggerEl = triggerEl
    blockedFloatingEl = floatingEl
    scopeElement.style.pointerEvents = 'none'
    triggerEl.style.pointerEvents = 'auto'
    floatingEl.style.pointerEvents = 'auto'
  }

  onCleanup(() => {
    hoverOpenTimeout.clear()
    hoverCloseTimeout.clear()
    restoreOutsidePointerEvents()
  })

  createEffect(open, (isOpen) => {
    if (!isOpen) {
      hoverOpenTimeout.clear()
      hoverCloseTimeout.clear()
      restoreOutsidePointerEvents()
    }
  })

  const setValue = (
    nextValue: Value | null,
    eventDetails: Omit<NavigationMenuRootChangeEventDetails, 'preventUnmountOnClose'>,
  ): void => {
    if (nextValue === undefined || nextValue === null) {
      closeReason = eventDetails.reason
    } else {
      setOpenReason(eventDetails.reason)
    }

    let unmountPrevented = false
    const changeEventDetails = Object.assign(eventDetails, {
      preventUnmountOnClose() {
        unmountPrevented = true
      },
    }) as unknown as NavigationMenuRootChangeEventDetails

    const currentValue = untrack(value)
    if (nextValue !== currentValue) {
      const committed = setValueControllable(nextValue, changeEventDetails)
      if (!committed && changeEventDetails.isCanceled) {
        return
      }
    }

    if (nextValue === undefined || nextValue === null) {
      if (currentValue !== undefined && currentValue !== null) {
        setPreventUnmountOnClose(unmountPrevented)
      }
      setActivationDirection(null)
    }

    if (
      nested() &&
      (nextValue === undefined || nextValue === null) &&
      eventDetails.reason === REASONS.linkPress &&
      parentRootContext
    ) {
      parentRootContext.setValue(null, eventDetails)
    }
  }

  const cancelHoverOpen = (): void => {
    hoverOpenTimeout.clear()
  }

  const cancelHoverClose = (): void => {
    hoverCloseTimeout.clear()
    parentRootContext?.onChildHoverEnter()
  }

  const scheduleHoverOpen = (
    itemValue: Value,
    delayMs: number,
    event: MouseEvent,
    triggerEl?: Element,
  ): void => {
    hoverCloseTimeout.clear()
    parentRootContext?.onChildHoverEnter()
    if (delayMs <= 0) {
      hoverOpenTimeout.clear()
      setValue(itemValue, createChangeEventDetails(REASONS.triggerHover, event, triggerEl))
      return
    }
    hoverOpenTimeout.start(delayMs, () => {
      setValue(itemValue, createChangeEventDetails(REASONS.triggerHover, event, triggerEl))
    })
  }

  const scheduleHoverClose = (delayMs: number, event: MouseEvent, triggerEl?: Element): void => {
    hoverOpenTimeout.clear()
    const doClose = () => {
      if (hasOpenChild()) {
        return
      }
      setValue(null, createChangeEventDetails(REASONS.triggerHover, event, triggerEl))
      parentRootContext?.onChildHoverLeave(event)
    }
    if (delayMs <= 0) {
      hoverCloseTimeout.clear()
      doClose()
      return
    }
    hoverCloseTimeout.start(delayMs, doClose)
  }

  const onChildHoverEnter = (): void => {
    hoverCloseTimeout.clear()
    parentRootContext?.onChildHoverEnter()
  }

  const onChildHoverLeave = (event: MouseEvent): void => {
    if (!untrack(open)) {
      return
    }
    const related = event.relatedTarget as Node | null
    const rootEl = untrack(rootElement)
    const popupEl = untrack(popupElement)
    if (
      related &&
      ((rootEl && containsComposed(rootEl, related)) ||
        (popupEl && containsComposed(popupEl, related)) ||
        descendantContains(related))
    ) {
      return
    }
    scheduleHoverClose(untrack(closeDelay), event)
  }

  const handleUnmount = (): void => {
    if (untrack(open)) {
      return
    }
    setPreventUnmountOnClose(false)
    setForceUnmounted(true)
  }

  const actions: NavigationMenuRootActions = {
    unmount: handleUnmount,
    close: () => setValue(null, createChangeEventDetails(REASONS.imperativeAction)),
  }

  createEffect(
    () => props.actionsRef,
    (refProp) => {
      if (!refProp) {
        return
      }
      if (typeof refProp === 'function') {
        refProp(actions)
      } else {
        refProp.current = actions
      }
      return () => {
        if (typeof refProp !== 'function') {
          refProp.current = null
        }
      }
    },
  )

  const contextActivationDirection = (): NavigationMenuActivationDirection =>
    open() ? activationDirection() : null

  const contextValue: NavigationMenuRootContextValue<Value> = {
    open,
    value,
    setValue,
    mounted,
    transitionStatus,
    transition,
    rootElement,
    setRootElement,
    positionerElement,
    setPositionerElement,
    popupElement,
    setPopupElement,
    viewportElement,
    setViewportElement,
    viewportTargetElement,
    setViewportTargetElement,
    activeTriggerElement,
    setActiveTriggerElement,
    prevTriggerElement: () => prevTriggerEl,
    setPrevTriggerElement: (el) => {
      prevTriggerEl = el
    },
    currentContentElement: () => currentContentEl,
    setCurrentContentElement: (el) => {
      currentContentEl = el
    },
    activationDirection: contextActivationDirection,
    setActivationDirection,
    nested,
    delay,
    closeDelay,
    orientation,
    viewportInert,
    setViewportInert,
    side,
    setSide,
    align,
    setAlign,
    openReason,
    beforeInsideRef,
    afterInsideRef,
    beforeOutsideRef,
    afterOutsideRef,
    popupAutoSizeResetRef,
    layerEntry,
    scheduleHoverOpen,
    cancelHoverOpen,
    scheduleHoverClose,
    cancelHoverClose,
    blockOutsidePointerEvents,
    restoreOutsidePointerEvents,
    registerChildRoot,
    descendantContains,
    hasOpenChild,
    onChildHoverEnter,
    onChildHoverLeave,
  }

  const state = (): NavigationMenuRootState => ({
    open: open(),
    nested: nested(),
  })

  const rest = omit(
    props,
    'defaultValue',
    'value',
    'onValueChange',
    'actionsRef',
    'delay',
    'closeDelay',
    'orientation',
    'onOpenChangeComplete',
    'render',
    'class',
    'style',
    'ref',
  )

  const Render = (p: RenderElementProps<'nav'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NavigationMenuRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    if (nested()) {
      return <div {...(p as ElementPropsOf<'div'>)} />
    }
    return <nav {...(p as ElementPropsOf<'nav'>)} />
  }

  return (
    <NavigationMenuRootProvider value={contextValue}>
      <Render
        {...rest}
        ref={[props.ref, (el) => setRootElement(el as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </NavigationMenuRootProvider>
  )
}

export namespace NavigationMenuRoot {
  export type State = NavigationMenuRootState
  export type Props<TValue = any> = NavigationMenuRootProps<TValue>
  export type Value<TValue = any> = TValue | null
  export type Actions = NavigationMenuRootActions
  export type ChangeEventReason = NavigationMenuRootChangeEventReason
  export type ChangeEventDetails = NavigationMenuRootChangeEventDetails
}
