import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, createSignal, onCleanup, untrack } from 'solid-js'

import { useOptionalContextMenuRootContext } from '../../context-menu/root/ContextMenuRootContext'
import {
  createDomCollection,
  findBoundaryEnabledIndex,
  findNextEnabledIndex,
} from '../../internals/composite'
import { createControllableValue } from '../../internals/controllable-value'
import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { getFilter } from '../../internals/filter'
import { acquireAriaHideOutside } from '../../internals/overlay/aria-hide'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { isTopOverlay, pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { isPointerInSafeArea } from '../../internals/overlay/safe-polygon'
import type { Point } from '../../internals/overlay/safe-polygon'
import { acquireBodyScrollLock } from '../../internals/overlay/scroll-lock'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import { createTypeahead } from '../../internals/typeahead'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalMenubarContext } from '../../menubar/MenubarContext'
import {
  MenuFilterProviderContextProvider,
  useOptionalMenuFilterProviderContext,
} from '../filter-provider/MenuFilterProviderContext'
import type { MenuFilterProviderChangeEventDetails } from '../filter-provider/MenuFilterProviderOptions'
import { MenuFilterContextProvider } from '../filter-root/MenuFilterContext'
import type {
  MenuFilterContextValue,
  MenuFilterItemRegistration,
} from '../filter-root/MenuFilterContext'
import type { MenuHandle } from '../store/MenuHandle'
import { findRootOwnerId } from '../utils/findRootOwnerId'
import { createMenuTreeEvents } from '../utils/menuTreeEvents'

import { MenuRootProvider, useOptionalMenuRootContext } from './MenuRootContext'
import type {
  MenuHoverConfig,
  MenuInstantType,
  MenuItemEntry,
  MenuParent,
  MenuRootActions,
  MenuRootChangeEventDetails,
  MenuRootChangeEventReason,
  MenuRootContextValue,
  MenuRootHighlightEventDetails,
  MenuRootHighlightEventReason,
  MenuRootOrientation,
  MenuTriggerRegistration,
} from './MenuRootContext'

export type {
  MenuParent,
  MenuRootActions,
  MenuRootChangeEventDetails,
  MenuRootChangeEventReason,
  MenuRootHighlightEventDetails,
  MenuRootHighlightEventReason,
  MenuRootOrientation,
}

export interface MenuRootState {}

export interface MenuRootProps<Payload = unknown> {
  /**
   * Whether the menu is initially open.
   *
   * To render a controlled menu, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Whether to loop keyboard focus back to the first item
   * when the end of the list is reached while using the arrow keys.
   * @default true
   */
  loopFocus?: boolean | undefined
  /**
   * Whether moving the pointer over items should highlight them.
   * Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state.
   * @default true
   */
  highlightItemOnHover?: boolean | undefined
  /**
   * Determines if the menu enters a modal state when open.
   * - `true`: user interaction is limited to the menu: document page scroll is locked and pointer interactions on outside elements are disabled.
   * - `false`: user interaction with the rest of the document is allowed.
   *
   * Nested menus ignore this prop, and menus opened by hover are never modal.
   * @default true
   */
  modal?: boolean | undefined
  /**
   * Event handler called when the menu is opened or closed.
   */
  onOpenChange?: ((open: boolean, eventDetails: MenuRootChangeEventDetails) => void) | undefined
  /**
   * Event handler called after any animations complete when the menu is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * Callback fired when an item is highlighted or unhighlighted.
   */
  onItemHighlighted?:
    | ((
        highlightedItem: HTMLElement | undefined,
        eventDetails: MenuRootHighlightEventDetails,
      ) => void)
    | undefined
  /**
   * Whether the menu is currently open.
   */
  open?: boolean | undefined
  /**
   * The visual orientation of the menu.
   * Controls whether roving focus uses up/down or left/right arrow keys.
   * @default 'vertical'
   */
  orientation?: MenuRootOrientation | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * When in a submenu, determines whether pressing the Escape key
   * closes the entire menu, or only the current child menu.
   * @default false
   */
  closeParentOnEsc?: boolean | undefined
  /**
   * A callback ref to imperative actions.
   * - `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes.
   * - `close`: Closes the menu imperatively when called.
   */
  actionsRef?: ((actions: MenuRootActions) => void) | undefined
  /**
   * ID of the trigger that the menu is associated with.
   * This is useful in conjunction with the `open` prop to create a controlled menu.
   */
  triggerId?: string | null | undefined
  /**
   * ID of the trigger that the menu is associated with.
   * This is useful in conjunction with the `defaultOpen` prop to create an initially open menu.
   */
  defaultTriggerId?: string | null | undefined
  /**
   * A handle to associate the menu with a trigger.
   * If specified, allows external triggers to control the menu's open state.
   */
  handle?: MenuHandle<Payload> | undefined
  /**
   * The content of the menu.
   * This can be a regular JSX node or a render function that receives `{ payload }` of the active trigger.
   */
  children?: JSX.Element | ((props: { payload: Payload | undefined }) => JSX.Element)
}

export interface MenuRootInternalProps<Payload = unknown> extends MenuRootProps<Payload> {
  /**
   * Marks this root as a submenu of the enclosing menu.
   */
  isSubmenu?: boolean | undefined
}

/**
 * @internal
 */
export function MenuRootInternal<Payload = unknown>(
  props: MenuRootInternalProps<Payload>,
): JSX.Element {
  const direction = useDirection()
  const contextMenuCtx = useOptionalContextMenuRootContext()
  const parentMenuCtx = useOptionalMenuRootContext()
  const menubarCtx = useOptionalMenubarContext()
  const filterProviderCtx = useOptionalMenuFilterProviderContext()

  const parent = createMemo<MenuParent>(() => {
    if (props.isSubmenu && parentMenuCtx) {
      return { type: 'menu', context: parentMenuCtx }
    }
    if (menubarCtx && !props.isSubmenu) {
      return { type: 'menubar', context: menubarCtx }
    }
    if (contextMenuCtx && !parentMenuCtx) {
      return { type: 'context-menu', context: contextMenuCtx }
    }
    return { type: undefined }
  })

  const nested = createMemo(() => parent().type === 'menu')
  const disabled = createMemo(() => {
    const p = parent()
    if ((p.type === 'menubar' || p.type === 'menu') && p.context.disabled()) {
      return true
    }
    return Boolean(props.disabled)
  })
  const modal = createMemo(() => {
    const p = parent()
    if (p.type === 'menu') {
      return false
    }
    if (p.type === 'menubar') {
      return p.context.modal()
    }
    if (p.type === 'context-menu') {
      return true
    }
    return props.modal ?? true
  })
  const loopFocus = createMemo(() => props.loopFocus ?? true)
  const highlightItemOnHover = createMemo(() => props.highlightItemOnHover ?? true)
  const orientation = createMemo<MenuRootOrientation>(() => props.orientation ?? 'vertical')
  const closeParentOnEsc = createMemo(() => Boolean(props.closeParentOnEsc))

  const ownRootId = createId(undefined, 'menu-root')
  const rootId = createMemo(() => {
    const p = parent()
    if (p.type === 'menu') {
      return p.context.rootId()
    }
    if (p.type === 'menubar') {
      return p.context.rootId()
    }
    if (p.type === 'context-menu') {
      return p.context.rootId()
    }
    return ownRootId()
  })

  const treeEvents =
    untrack(parent).type === 'menu'
      ? (untrack(parent) as { type: 'menu'; context: MenuRootContextValue }).context.treeEvents
      : createMenuTreeEvents()

  const [open, setOpenState] = createControllableValue<boolean, MenuRootChangeEventDetails>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
    onChange(nextOpen, eventDetails) {
      props.onOpenChange?.(nextOpen, eventDetails)
    },
  })

  const [unmountPrevented, setUnmountPrevented] = createSignal(false)

  // Keep Menubar's hasSubmenuOpen in sync when menu open is controlled externally.
  // Registered early so hasSubmenuOpen clears before focus-restoration effects run on close.
  createEffect(
    () => ({ isOpen: open(), p: parent() }),
    ({ isOpen, p }) => {
      if (p.type === 'menubar') {
        p.context.onSubmenuOpenChange(contextValue, isOpen, REASONS.none)
      }
    },
  )

  // Filter state (only active when wrapped in Menu.FilterProvider)
  const hasFilter = Boolean(filterProviderCtx)
  const filterOptions = createMemo(() => filterProviderCtx?.options() ?? {})
  const autoHighlight = createMemo<boolean | 'always'>(() => filterOptions().autoHighlight ?? false)
  const isFilteringDisabled = createMemo(() => filterOptions().filter === null)

  const [query, setQueryState] = createControllableValue<
    string,
    MenuFilterProviderChangeEventDetails
  >({
    value: () => filterOptions().value,
    defaultValue: () => filterOptions().defaultValue ?? '',
    onChange(nextVal, details) {
      filterOptions().onValueChange?.(nextVal, details)
    },
  })

  const [inputFocusVisible, setInputFocusVisible] = createSignal(false)
  const [keyboardModality, setKeyboardModality] = createSignal(false)
  const [focusOwnerElement, setFocusOwnerElement] = createSignal<HTMLInputElement | undefined>(
    undefined,
  )
  const [filterItems, setFilterItems] = createSignal<Array<MenuFilterItemRegistration>>([])

  const defaultFilter = createMemo(() => getFilter({ locale: filterOptions().locale }))

  function matchesItem(text: string): boolean {
    if (!hasFilter) {
      return true
    }
    const opts = filterOptions()
    if (opts.filter === null) {
      return true
    }
    const q = query().trim()
    if (!q) {
      return true
    }
    if (typeof opts.filter === 'function') {
      return opts.filter(text, q)
    }
    return defaultFilter().contains(text, q)
  }

  function registerFilterItem(entry: MenuFilterItemRegistration): () => void {
    setFilterItems((prev) => (prev.includes(entry) ? prev : [...prev, entry]))
    return () => {
      setFilterItems((prev) => prev.filter((item) => item !== entry))
    }
  }

  const visibleGroupState = createMemo(() => {
    const registered = filterItems()
    let anyVisible = false
    const groupsWithItems = new Set<string>()
    const groupsWithVisible = new Set<string>()
    for (const item of registered) {
      if (item.groupId !== undefined) {
        groupsWithItems.add(item.groupId)
      }
      if (matchesItem(item.getText())) {
        anyVisible = true
        if (item.groupId !== undefined) {
          groupsWithVisible.add(item.groupId)
        }
      }
    }
    return { anyVisible, groupsWithItems, groupsWithVisible }
  })

  const hasVisibleItems = () => visibleGroupState().anyVisible

  function hasVisibleItemsInGroup(groupId: string): boolean {
    const { groupsWithItems, groupsWithVisible } = visibleGroupState()
    if (!groupsWithItems.has(groupId)) {
      return true
    }
    return groupsWithVisible.has(groupId)
  }

  const transition = createTransitionStatus({
    open,
    onOpenChangeComplete(nextOpen) {
      if (!nextOpen && untrack(unmountPrevented)) {
        return
      }
      if (!nextOpen && hasFilter && untrack(query) !== '') {
        setQueryState('', createChangeEventDetails('popup-close', undefined) as any)
      }
      props.onOpenChangeComplete?.(nextOpen)
    },
  })

  const mounted = createMemo(() => transition.mounted() || unmountPrevented())

  const defaultPopupId = createId(undefined, 'menu-popup')
  const [popupId, setPopupId] = createSignal(untrack(defaultPopupId))
  const [listId, setListId] = createSignal<string | undefined>(undefined)
  const [listElement, setListElement] = createSignal<HTMLElement | undefined>(undefined)
  const [triggerElement, setTriggerElementState] = createSignal<HTMLElement | undefined>(undefined)
  const [activationDirection, setActivationDirection] = createSignal<string | undefined>(undefined)

  function setTriggerElement(nextEl: HTMLElement | undefined) {
    const prevEl = untrack(triggerElement)
    if (untrack(open) && prevEl && nextEl && prevEl !== nextEl) {
      const prevRect = prevEl.getBoundingClientRect()
      const nextRect = nextEl.getBoundingClientRect()
      const dx = nextRect.left - prevRect.left
      const dy = nextRect.top - prevRect.top
      const parts: Array<string> = []
      if (dx > 0) {
        parts.push('right')
      } else if (dx < 0) {
        parts.push('left')
      }
      if (dy > 0) {
        parts.push('down')
      } else if (dy < 0) {
        parts.push('up')
      }
      setActivationDirection(parts.length > 0 ? parts.join(' ') : undefined)
    }
    setTriggerElementState(nextEl)
  }

  const [activeTriggerId, setActiveTriggerIdState] = createSignal<string | null>(
    untrack(() => props.triggerId ?? props.defaultTriggerId ?? null),
  )
  const [payload, setPayload] = createSignal<Payload | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [side, setSide] = createSignal<Side>(untrack(nested) ? 'right' : 'bottom')
  const [align, setAlign] = createSignal<Align>('start')
  const [openReason, setOpenReason] = createSignal<MenuRootChangeEventReason | undefined>(undefined)
  const [instantType, setInstantType] = createSignal<MenuInstantType>(undefined)
  const [activeHoverConfig, setActiveHoverConfig] = createSignal<MenuHoverConfig>({
    openOnHover: false,
    closeDelay: 0,
  })
  const [stickIfOpen, setStickIfOpen] = createSignal(false)
  const allowMouseUpTrigger = { current: false }

  const localTriggers = new Map<string, MenuTriggerRegistration<Payload>>()
  const childSubmenus = new Map<
    string,
    {
      id: string
      close: (reason: MenuRootChangeEventReason, event?: Event) => void
      popupElement: () => HTMLElement | undefined
    }
  >()

  const itemCollection = createDomCollection<MenuItemEntry>()
  const [highlightedIndex, setHighlightedIndexRaw] = createSignal<number | null>(null)
  const typeahead = createTypeahead({
    items: () => getNavigableItems(),
    getText: (item) => untrack(item.entry.label),
    isDisabled: (item) => untrack(item.entry.disabled),
    getActiveIndex: () => {
      const currentIdx = untrack(highlightedIndex)
      if (currentIdx === null) {
        return -1
      }
      return getNavigableItems().findIndex((n) => n.index === currentIdx)
    },
    onMatch(matched) {
      setHighlightedIndex(matched.index, REASONS.keyboard, undefined, true)
    },
  })

  const resolvedActiveTriggerId = createMemo<string | null>(() =>
    props.triggerId !== undefined ? props.triggerId : activeTriggerId(),
  )

  const highlightedItemId = createMemo<string | undefined>(() => {
    const idx = highlightedIndex()
    if (idx === null) {
      return undefined
    }
    const item = itemCollection.items()[idx]
    return item?.id
  })

  let lastReportedItem: HTMLElement | undefined

  function setHighlightedIndex(
    index: number | null,
    reason: MenuRootHighlightEventReason = REASONS.none,
    event?: Event,
    focusItem = false,
  ) {
    const items = untrack(itemCollection.items)
    const nextIdx = index !== null && index >= 0 && index < items.length ? index : null
    setHighlightedIndexRaw(nextIdx)

    const entry = nextIdx !== null ? items[nextIdx] : undefined
    const el = entry ? untrack(entry.element) : undefined

    if (el !== lastReportedItem) {
      lastReportedItem = el
      if (props.onItemHighlighted) {
        const label = entry ? untrack(entry.label) : undefined
        props.onItemHighlighted(el, createGenericEventDetails(reason, event, { label }))
      }
    }

    if (focusItem && el && !hasFilter) {
      el.focus({ preventScroll: true })
    }
  }

  function highlightItemById(
    id: string,
    reason: MenuRootHighlightEventReason = REASONS.none,
    event?: Event,
    focusItem = false,
  ) {
    const items = untrack(itemCollection.items)
    const idx = items.findIndex((item) => item.id === id)
    setHighlightedIndex(idx >= 0 ? idx : null, reason, event, focusItem)
  }

  function getNavigableItems(): Array<{ index: number; entry: MenuItemEntry }> {
    itemCollection.sortItems()
    const items = untrack(itemCollection.items)
    const result: Array<{ index: number; entry: MenuItemEntry }> = []
    for (let i = 0; i < items.length; i += 1) {
      const entry = items[i]
      if (!entry) {
        continue
      }
      const isVisible = entry.visible ? untrack(entry.visible) : true
      if (isVisible) {
        result.push({ index: i, entry })
      }
    }
    return result
  }

  function setActiveTriggerId(id: string | null) {
    setActiveTriggerIdState(id)
  }

  function findTrigger(triggerId: string): MenuTriggerRegistration<Payload> | undefined {
    const local = localTriggers.get(triggerId)
    if (local) {
      return local
    }
    return untrack(() => props.handle)?.getTrigger(triggerId)
  }

  function registerTrigger(entry: MenuTriggerRegistration<Payload>): () => void {
    localTriggers.set(entry.id, entry)
    return () => {
      if (localTriggers.get(entry.id) === entry) {
        localTriggers.delete(entry.id)
      }
    }
  }

  function registerSubmenu(entry: {
    id: string
    close: (reason: MenuRootChangeEventReason, event?: Event) => void
    popupElement: () => HTMLElement | undefined
  }): () => void {
    childSubmenus.set(entry.id, entry)
    return () => {
      if (childSubmenus.get(entry.id) === entry) {
        childSubmenus.delete(entry.id)
      }
    }
  }

  function closeOtherSubmenus(exceptId: string, reason: MenuRootChangeEventReason, event?: Event) {
    for (const [id, sub] of childSubmenus) {
      if (id !== exceptId) {
        sub.close(reason, event)
      }
    }
  }

  function closeAllSubmenus(reason: MenuRootChangeEventReason, event?: Event) {
    for (const sub of childSubmenus.values()) {
      sub.close(reason, event)
    }
  }

  function containsInTree(target: EventTarget | null): boolean {
    if (!isNode(target)) {
      return false
    }
    const popEl = untrack(popupElement)
    if (popEl && containsComposed(popEl, target)) {
      return true
    }
    const posEl = untrack(positionerElement)
    if (posEl && containsComposed(posEl, target)) {
      return true
    }
    for (const sub of childSubmenus.values()) {
      const subPop = sub.popupElement()
      if (subPop && containsComposed(subPop, target)) {
        return true
      }
    }
    const ownerId = findRootOwnerId(target)
    if (ownerId && ownerId === untrack(rootId)) {
      return true
    }
    return false
  }

  const layerEntry: OverlayStackEntry = {
    contentElement: () => untrack(popupElement),
    triggerElement: () => untrack(triggerElement),
    ownerDocument: typeof document !== 'undefined' ? document : undefined,
  }

  // Hover & safe-polygon timers
  let openTimer: ReturnType<typeof setTimeout> | undefined
  let closeTimer: ReturnType<typeof setTimeout> | undefined
  let releaseSafePolygonListener: (() => void) | undefined

  function clearOpenTimer() {
    if (openTimer !== undefined) {
      clearTimeout(openTimer)
      openTimer = undefined
    }
  }

  function clearCloseTimer() {
    if (closeTimer !== undefined) {
      clearTimeout(closeTimer)
      closeTimer = undefined
    }
  }

  function clearSafePolygonListener() {
    if (releaseSafePolygonListener) {
      releaseSafePolygonListener()
      releaseSafePolygonListener = undefined
    }
  }

  function cancelHoverClose() {
    clearCloseTimer()
    clearSafePolygonListener()
  }

  function cancelHoverTimers() {
    clearOpenTimer()
    clearCloseTimer()
    clearSafePolygonListener()
  }

  onCleanup(() => {
    cancelHoverTimers()
  })

  function setOpen(
    nextOpen: boolean,
    reason: MenuRootChangeEventReason,
    event?: Event,
    triggerEl?: HTMLElement,
    options?: { triggerId?: string | null; payload?: Payload; instant?: MenuInstantType },
  ) {
    if (nextOpen && untrack(disabled)) {
      return
    }

    const baseDetails = createChangeEventDetails(reason, event, triggerEl)
    let preventUnmount = false
    const details: MenuRootChangeEventDetails = {
      ...baseDetails,
      cancel: baseDetails.cancel,
      allowPropagation: baseDetails.allowPropagation,
      get isCanceled() {
        return baseDetails.isCanceled
      },
      get isPropagationAllowed() {
        return baseDetails.isPropagationAllowed
      },
      preventUnmountOnClose() {
        preventUnmount = true
      },
    } as unknown as MenuRootChangeEventDetails

    const prevOpen = untrack(open)
    const nextTriggerId = options?.triggerId
    const isTriggerSwitch =
      nextOpen &&
      prevOpen &&
      nextTriggerId !== undefined &&
      nextTriggerId !== untrack(resolvedActiveTriggerId)

    if (prevOpen === nextOpen && !isTriggerSwitch) {
      return
    }

    setOpenState(nextOpen, details)

    if (details.isCanceled) {
      return
    }

    if (nextOpen) {
      setUnmountPrevented(false)
      setOpenReason(reason)
      setInstantType(
        options?.instant ??
          (isTriggerSwitch
            ? 'trigger-change'
            : reason === REASONS.triggerPress
              ? 'click'
              : undefined),
      )
      if (triggerEl) {
        setTriggerElement(triggerEl)
      }
      if (nextTriggerId !== undefined) {
        setActiveTriggerId(nextTriggerId)
      }
      if (options && 'payload' in options) {
        setPayload(() => options.payload)
      }
      if (reason === REASONS.triggerHover) {
        setStickIfOpen(true)
      }
    } else {
      cancelHoverTimers()
      closeAllSubmenus(reason, event)
      setOpenReason(reason)
      setInstantType(options?.instant ?? (reason === REASONS.escapeKey ? 'dismiss' : undefined))
      setStickIfOpen(false)
      setHighlightedIndex(null, REASONS.none, event, false)
      if (preventUnmount) {
        setUnmountPrevented(true)
      }
    }

    const p = untrack(parent)
    if (p.type === 'menubar') {
      p.context.onSubmenuOpenChange(contextValue, nextOpen, reason, event)
    }
    if (p.type === 'menu' && nextOpen) {
      p.context.closeOtherSubmenus(untrack(ownRootId), REASONS.siblingOpen, event)
    }

    treeEvents.emit('nodeOpenChange', {
      open: nextOpen,
      reason,
      nodeId: untrack(ownRootId),
      parentNodeId: p.type === 'menu' ? p.context.rootId() : null,
    })
  }

  function closeTree(reason: MenuRootChangeEventReason, event?: Event) {
    const p = untrack(parent)
    if (p.type === 'menu') {
      p.context.closeTree(reason, event)
    } else {
      setOpen(false, reason, event)
    }
  }

  function scheduleHoverOpen(
    delay: number,
    event: Event,
    triggerEl: HTMLElement | undefined,
    triggerId: string,
    nextPayload: Payload | undefined,
    closeDelay: number,
  ) {
    cancelHoverTimers()
    setActiveHoverConfig({ openOnHover: true, closeDelay })

    const doOpen = () => {
      openTimer = undefined
      setOpen(true, REASONS.triggerHover, event, triggerEl, {
        triggerId,
        payload: nextPayload,
      })
    }

    if (delay <= 0) {
      doOpen()
    } else {
      openTimer = setTimeout(doOpen, delay)
    }
  }

  function scheduleHoverClose(closeDelay: number, event: Event) {
    clearOpenTimer()
    clearCloseTimer()
    clearSafePolygonListener()

    const startCloseTimer = (closeEvent: Event) => {
      clearCloseTimer()
      if (closeDelay <= 0) {
        setOpen(false, REASONS.triggerHover, closeEvent)
      } else {
        closeTimer = setTimeout(() => {
          closeTimer = undefined
          setOpen(false, REASONS.triggerHover, closeEvent)
        }, closeDelay)
      }
    }

    const triggerEl = untrack(triggerElement)
    const popEl = untrack(popupElement)
    if (
      event instanceof PointerEvent &&
      triggerEl &&
      popEl &&
      untrack(open) &&
      typeof document !== 'undefined'
    ) {
      const origin: Point = [event.clientX, event.clientY]
      const popupRect = popEl.getBoundingClientRect()

      if (popupRect.width > 0 && popupRect.height > 0) {
        releaseSafePolygonListener = attachEventListener(
          document,
          'pointermove',
          // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
          (moveEvent: PointerEvent) => {
            const target = moveEvent.target
            if ((isNode(target) && containsComposed(triggerEl, target)) || containsInTree(target)) {
              cancelHoverClose()
              return
            }
            if (!isPointerInSafeArea(moveEvent, untrack(side), triggerEl, popEl, origin)) {
              clearSafePolygonListener()
              startCloseTimer(moveEvent)
            }
          },
        )
        return
      }
    }

    startCloseTimer(event)
  }

  function unmount() {
    setUnmountPrevented(false)
    if (!untrack(open)) {
      props.onOpenChangeComplete?.(false)
    }
  }

  // Register as submenu with parent MenuRoot
  createEffect(parent, (p) => {
    if (p.type !== 'menu') {
      return
    }
    return p.context.registerSubmenu({
      id: untrack(ownRootId),
      close: (reason, event) => setOpen(false, reason, event),
      popupElement,
    })
  })

  // Wire ContextMenuRootContext actionsRef & positionerRef
  createEffect(
    () => ({ p: parent(), posEl: positionerElement() }),
    ({ p, posEl }) => {
      if (p.type !== 'context-menu') {
        return
      }
      p.context.positionerRef.current = posEl
      p.context.actionsRef.current = {
        setOpen(nextOpen, details) {
          setOpen(nextOpen, details.reason, details.event)
        },
      }
    },
  )

  // Expose imperative actionsRef
  createEffect(
    () => props.actionsRef,
    (actionsRef) => {
      actionsRef?.({
        close() {
          setOpen(false, REASONS.imperativeAction)
        },
        unmount,
      })
    },
  )

  // Sync controlled/initial triggerId with registered triggers
  createEffect(resolvedActiveTriggerId, (tid) => {
    if (!tid) {
      return
    }
    const found = findTrigger(tid)
    if (found) {
      const el = untrack(found.element)
      if (el) {
        setTriggerElement(el)
      }
      setPayload(() => untrack(found.payload))
    }
  })

  // Register with detached MenuHandle
  const handleAdapter = {
    get context() {
      return contextValue
    },
    openByTrigger(triggerId: string | null) {
      const trigger = triggerId ? findTrigger(triggerId) : undefined
      setOpen(
        true,
        REASONS.imperativeAction,
        undefined,
        trigger ? untrack(trigger.element) : undefined,
        {
          triggerId: triggerId ?? null,
          payload: trigger ? untrack(trigger.payload) : undefined,
        },
      )
    },
    openWithPayload(nextPayload: Payload) {
      setOpen(true, REASONS.imperativeAction, undefined, undefined, {
        triggerId: null,
        payload: nextPayload,
      })
    },
    close() {
      setOpen(false, REASONS.imperativeAction)
    },
  }

  const initialHandle = untrack(() => props.handle)
  if (initialHandle) {
    initialHandle.registerRootSync(handleAdapter)
  }

  createEffect(
    () => props.handle,
    (handle) => {
      if (!handle) {
        return
      }
      return handle.attachRoot(handleAdapter)
    },
  )

  // Auto-highlight effect for filterable menus
  createEffect(
    () => ({
      isOpen: open(),
      q: query(),
      auto: autoHighlight(),
      items: itemCollection.items(),
    }),
    ({ isOpen, q, auto }) => {
      if (!hasFilter || !isOpen) {
        return
      }
      const shouldAuto = auto === 'always' || (auto === true && q.trim() !== '')
      if (shouldAuto) {
        const nav = getNavigableItems()
        const firstEnabled = nav.find((item) => !untrack(item.entry.disabled))
        setHighlightedIndex(
          firstEnabled ? firstEnabled.index : null,
          REASONS.none,
          undefined,
          false,
        )
      } else if (q.trim() !== '') {
        // When query changes and current highlighted item is no longer visible, clear highlight
        const current = untrack(highlightedIndex)
        if (current !== null) {
          const items = untrack(itemCollection.items)
          const currentEntry = items[current]
          const isStillVisible = currentEntry?.visible ? untrack(currentEntry.visible) : true
          if (!isStillVisible) {
            setHighlightedIndex(null, REASONS.none, undefined, false)
          }
        }
      }
    },
  )

  // Overlay stack, modal scroll lock, aria-hide, Escape, outside press
  createEffect(
    () => ({ isOpen: open(), isModal: modal(), reason: openReason() }),
    ({ isOpen, isModal, reason }) => {
      if (!isOpen) {
        return
      }

      const popLayer = pushOverlayLayer(layerEntry)
      const shouldApplyModal = isModal && !untrack(nested) && reason !== REASONS.triggerHover
      const releaseScrollLock = shouldApplyModal
        ? acquireBodyScrollLock(untrack(triggerElement) ?? untrack(popupElement) ?? document.body)
        : undefined

      let releaseAriaHide: (() => void) | undefined
      if (shouldApplyModal) {
        const popEl = untrack(popupElement)
        if (popEl) {
          releaseAriaHide = acquireAriaHideOutside(popEl)
        }
      }

      const releaseOutsidePointer = attachEventListener(
        document,
        'pointerdown',
        (event: PointerEvent) => {
          if (!isTopOverlay(layerEntry)) {
            return
          }
          const target = event.target
          if (containsInTree(target)) {
            return
          }
          const trigEl = untrack(triggerElement)
          if (trigEl && isNode(target) && containsComposed(trigEl, target)) {
            return
          }
          const p = untrack(parent)
          const menubarEl = p.type === 'menubar' ? untrack(p.context.contentElement) : undefined
          if (menubarEl && isNode(target) && containsComposed(menubarEl, target)) {
            return
          }
          if (p.type === 'menu' && p.context.containsInTree(target)) {
            return
          }
          closeTree(REASONS.outsidePress, event)
        },
        true,
      )

      const releaseKeyDown = attachEventListener(document, 'keydown', (event: KeyboardEvent) => {
        if (event.key !== 'Escape') {
          return
        }
        if (!isTopOverlay(layerEntry)) {
          return
        }
        event.preventDefault()
        event.stopPropagation()
        const p = untrack(parent)
        if (p.type === 'menu' && untrack(closeParentOnEsc)) {
          closeTree(REASONS.escapeKey, event)
        } else {
          setOpen(false, REASONS.escapeKey, event)
          const trig = untrack(triggerElement)
          if (trig && document.contains(trig)) {
            trig.focus({ preventScroll: true })
          }
        }
      })

      return () => {
        popLayer()
        releaseScrollLock?.()
        releaseAriaHide?.()
        releaseOutsidePointer()
        releaseKeyDown()
      }
    },
  )

  function handleTypeaheadKeyDown(event: KeyboardEvent): boolean {
    if (hasFilter || untrack(disabled)) {
      return false
    }
    const matched = typeahead.handleKeyDown(event)
    if (matched) {
      event.preventDefault()
    }
    return matched
  }

  function handlePopupKeyDown(event: KeyboardEvent) {
    if (untrack(disabled)) {
      return
    }
    const orient = untrack(orientation)
    const isRtl = untrack(direction) === 'rtl'
    const nextKey = orient === 'vertical' ? 'ArrowDown' : isRtl ? 'ArrowLeft' : 'ArrowRight'
    const prevKey = orient === 'vertical' ? 'ArrowUp' : isRtl ? 'ArrowRight' : 'ArrowLeft'
    const openSubKey = isRtl ? 'ArrowLeft' : 'ArrowRight'
    const closeSubKey = isRtl ? 'ArrowRight' : 'ArrowLeft'

    if (event.key === 'Tab') {
      closeTree(REASONS.focusOut, event)
      return
    }

    if (
      event.key === nextKey ||
      event.key === prevKey ||
      event.key === 'Home' ||
      event.key === 'End'
    ) {
      const nav = getNavigableItems()
      if (nav.length === 0) {
        return
      }
      const navEntries = nav.map((n) => n.entry)
      const currentIdx = untrack(highlightedIndex)
      const currentNavIdx = currentIdx !== null ? nav.findIndex((n) => n.index === currentIdx) : -1
      const loop = untrack(loopFocus)

      let nextNavIdx: number
      if (event.key === 'Home') {
        nextNavIdx = findBoundaryEnabledIndex(navEntries, false)
      } else if (event.key === 'End') {
        nextNavIdx = findBoundaryEnabledIndex(navEntries, true)
      } else {
        const delta = event.key === nextKey ? 1 : -1
        if (hasFilter && !untrack(autoHighlight)) {
          // Allow stepping off the list back to the input
          if (delta === -1 && currentNavIdx === 0) {
            event.preventDefault()
            setHighlightedIndex(null, REASONS.keyboard, event, false)
            return
          }
          if (delta === 1 && currentNavIdx === navEntries.length - 1 && loop) {
            event.preventDefault()
            setHighlightedIndex(null, REASONS.keyboard, event, false)
            return
          }
        }
        nextNavIdx = findNextEnabledIndex(navEntries, currentNavIdx, delta, loop)
      }

      if (nextNavIdx >= 0) {
        const target = nav[nextNavIdx]
        if (target) {
          event.preventDefault()
          setHighlightedIndex(target.index, REASONS.keyboard, event, true)
        }
      }
      return
    }

    // Submenu open on ArrowRight (or ArrowLeft in RTL)
    if (orient === 'vertical' && event.key === openSubKey) {
      const currentIdx = untrack(highlightedIndex)
      if (currentIdx !== null) {
        const entry = untrack(itemCollection.items)[currentIdx]
        if (entry?.isSubmenuTrigger && !untrack(entry.disabled) && entry.openSubmenu) {
          event.preventDefault()
          entry.openSubmenu(REASONS.listNavigation, event)
          return
        }
      }
      const p = untrack(parent)
      if (p.type === 'menubar' && p.context.orientation() === 'horizontal') {
        event.preventDefault()
        p.context.navigateTriggers(untrack(triggerElement), 'next', true, event)
        return
      }
    }

    // Submenu close on ArrowLeft (or ArrowRight in RTL)
    if (orient === 'vertical' && event.key === closeSubKey) {
      const p = untrack(parent)
      if (p.type === 'menu') {
        event.preventDefault()
        setOpen(false, REASONS.listNavigation, event)
        const trig = untrack(triggerElement)
        if (trig && document.contains(trig)) {
          trig.focus({ preventScroll: true })
        }
        return
      }
      if (p.type === 'menubar' && p.context.orientation() === 'horizontal') {
        event.preventDefault()
        p.context.navigateTriggers(untrack(triggerElement), 'prev', true, event)
        return
      }
    }

    handleTypeaheadKeyDown(event)
  }

  const contextValue: MenuRootContextValue<Payload> = {
    open,
    mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    disabled,
    modal,
    loopFocus,
    highlightItemOnHover,
    orientation,
    closeParentOnEsc,
    parent,
    nested,
    rootId,
    popupId,
    setPopupId,
    listId,
    setListId,
    listElement,
    setListElement,
    triggerElement,
    setTriggerElement,
    activeTriggerId: resolvedActiveTriggerId,
    setActiveTriggerId,
    payload,
    setPayload,
    popupElement,
    setPopupElement,
    positionerElement,
    setPositionerElement,
    side,
    setSide,
    align,
    setAlign,
    openReason,
    instantType,
    activationDirection,
    activeHoverConfig,
    setActiveHoverConfig,
    stickIfOpen,
    setStickIfOpen,
    allowMouseUpTrigger,
    treeEvents,
    virtualFocus: () => hasFilter,
    get filterContext() {
      return filterContextValue
    },
    highlightedIndex,
    highlightedItemId,
    setHighlightedIndex,
    highlightItemById,
    items: itemCollection.items,
    registerItem: (entry) => itemCollection.registerItem(entry),
    sortItems: () => itemCollection.sortItems(),
    registerTrigger,
    setOpen,
    closeTree,
    scheduleHoverOpen,
    scheduleHoverClose,
    cancelHoverClose,
    cancelHoverTimers,
    handlePopupKeyDown,
    handleTypeaheadKeyDown,
    registerSubmenu,
    closeOtherSubmenus,
    closeAllSubmenus,
    containsInTree,
    isTopInOverlayStack: () => isTopOverlay(layerEntry),
    unmount,
  }

  const filterContextValue: MenuFilterContextValue | null = hasFilter
    ? {
        query,
        setQuery(nextVal, details) {
          setQueryState(nextVal, details)
        },
        autoHighlight,
        inputFocusVisible,
        setInputFocusVisible,
        keyboardModality,
        setKeyboardModality,
        focusOwnerElement,
        setFocusOwnerElement,
        matchesItem,
        registerFilterItem,
        hasVisibleItems,
        hasVisibleItemsInGroup,
        isFilteringDisabled,
      }
    : null

  const renderChildren = (): JSX.Element => {
    const c = props.children
    if (typeof c === 'function') {
      return c({ payload: payload() })
    }
    return c
  }

  return (
    <Show
      when={hasFilter}
      fallback={
        <MenuFilterContextProvider value={null}>
          <MenuRootProvider value={contextValue as MenuRootContextValue}>
            {renderChildren()}
          </MenuRootProvider>
        </MenuFilterContextProvider>
      }
    >
      <MenuFilterProviderContextProvider value={null}>
        <MenuFilterContextProvider value={filterContextValue}>
          <MenuRootProvider value={contextValue as MenuRootContextValue}>
            {renderChildren()}
          </MenuRootProvider>
        </MenuFilterContextProvider>
      </MenuFilterProviderContextProvider>
    </Show>
  )
}

/**
 * Groups all parts of the menu.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuRoot<Payload = unknown>(props: MenuRootProps<Payload>): JSX.Element {
  return MenuRootInternal(props)
}

export namespace MenuRoot {
  export type State = MenuRootState
  export type Props<Payload = unknown> = MenuRootProps<Payload>
  export type Actions = MenuRootActions
  export type ChangeEventReason = MenuRootChangeEventReason
  export type ChangeEventDetails = MenuRootChangeEventDetails
  export type HighlightEventReason = MenuRootHighlightEventReason
  export type HighlightEventDetails = MenuRootHighlightEventDetails
  export type Orientation = MenuRootOrientation
}
