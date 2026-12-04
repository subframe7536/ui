import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import type { FocusTarget } from '../../dialog/popup/DialogPopup'
import { useDialogPortalContext } from '../../dialog/portal/DialogPortalContext'
import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import {
  containFocusInContainer,
  focusTrigger,
  focusWithoutScrolling,
} from '../../internals/overlay/focus'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import * as DrawerBackdropCssVars from '../backdrop/DrawerBackdropCssVars'
import { useDrawerRootContext } from '../root/DrawerRootContext'
import type { DrawerSwipeDirection } from '../root/DrawerRootContext'
import { createDrawerSnapPoints, getSnapPointSwipeMovement } from '../root/useDrawerSnapPoints'
import { useDrawerViewportContext } from '../viewport/DrawerViewportContext'

import * as DrawerPopupCssVars from './DrawerPopupCssVars'

const COMPOSITE_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'])

// Module-level flag to ensure we only register the CSS properties once,
// regardless of how many Drawer components are mounted.
let drawerSwipeVarsRegistered = false

/**
 * Removes inheritance of high-frequency drawer swipe CSS variables, which
 * reduces style recalculation cost in complex drawers with deep subtrees.
 */
function removeCSSVariableInheritance() {
  if (drawerSwipeVarsRegistered) {
    return
  }

  if (typeof CSS !== 'undefined' && 'registerProperty' in CSS) {
    for (const name of [
      DrawerPopupCssVars.swipeMovementX,
      DrawerPopupCssVars.swipeMovementY,
      DrawerPopupCssVars.snapPointOffset,
    ]) {
      try {
        CSS.registerProperty({
          name,
          syntax: '<length>',
          inherits: false,
          initialValue: '0px',
        })
      } catch {
        /* ignore already-registered */
      }
    }

    for (const { name, initialValue } of [
      {
        name: DrawerBackdropCssVars.swipeProgress,
        initialValue: '0',
      },
      {
        name: DrawerPopupCssVars.swipeStrength,
        initialValue: '1',
      },
    ]) {
      try {
        CSS.registerProperty({
          name,
          syntax: '<number>',
          inherits: false,
          initialValue,
        })
      } catch {
        /* ignore already-registered */
      }
    }
  }

  drawerSwipeVarsRegistered = true
}

function resolveTarget(target: FocusTarget): HTMLElement | undefined {
  if (typeof target === 'function') {
    return target() ?? undefined
  }
  if (target instanceof HTMLElement) {
    return target
  }
  return undefined
}

export interface DrawerPopupState extends Record<string, unknown> {
  /**
   * Whether the drawer is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * Whether the active snap point is the full-height expanded state.
   */
  expanded: boolean
  /**
   * Whether the drawer is nested within a parent drawer.
   */
  nested: boolean
  /**
   * Whether the drawer has nested drawers open.
   */
  nestedDrawerOpen: boolean
  /**
   * Whether a nested drawer is currently being swiped.
   */
  nestedDrawerSwiping: boolean
  /**
   * The swipe direction used to dismiss the drawer.
   */
  swipeDirection: DrawerSwipeDirection
  /**
   * Whether the drawer is being swiped.
   */
  swiping: boolean
}

export interface DrawerPopupProps extends BaseUIComponentProps<'div', DrawerPopupState> {
  /**
   * Determines the element to focus when the drawer is opened.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (the popup element).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  initialFocus?: FocusTarget
  /**
   * Determines the element to focus when the drawer is closed.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (trigger or previously focused element).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  finalFocus?: FocusTarget
}

/**
 * A container for the drawer contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerPopup(props: DrawerPopupProps): JSX.Element {
  const ctx = useDialogContext()
  const drawerCtx = useDrawerRootContext()
  useDialogPortalContext()
  const swipe = useDrawerViewportContext()
  const { snapPoints, activeSnapPoint, activeSnapPointOffset } = createDrawerSnapPoints()

  const [el, setEl] = createSignal<HTMLElement>()
  const [popupHeight, setPopupHeight] = createSignal(0)
  let popupHeightRef = 0

  const nestedDrawerOpen = createMemo(() => drawerCtx.nestedOpenDrawerCount() > 0)
  const swiping = () => swipe?.swiping() ?? false
  const swipeStrength = () => swipe?.swipeStrength() ?? null

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setPopupId(id)
      }
    },
  )

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const releaseTransition = ctx.transition.registerElement(node)
    return () => {
      releaseTransition()
      ctx.setPopupElement(undefined)
    }
  })

  function measureHeight(node: HTMLElement | undefined) {
    if (!node) {
      return
    }

    const offsetHeight = node.offsetHeight
    const frontmost = untrack(drawerCtx.frontmostHeight)
    const hasNested = untrack(drawerCtx.hasNestedDrawer)

    // Only skip while the element is still actually stretched beyond its last measured height.
    if (popupHeightRef > 0 && frontmost > popupHeightRef && offsetHeight > popupHeightRef) {
      return
    }

    const keepHeightWhileNested = popupHeightRef > 0 && hasNested
    if (keepHeightWhileNested) {
      const oldHeight = popupHeightRef
      setPopupHeight(oldHeight)
      drawerCtx.onPopupHeightChange(oldHeight)
      return
    }

    const nextHeight = offsetHeight
    if (nextHeight === popupHeightRef) {
      return
    }

    popupHeightRef = nextHeight
    setPopupHeight(nextHeight)
    drawerCtx.onPopupHeightChange(nextHeight)
  }

  createEffect(
    () => ({ mounted: ctx.mounted(), node: el(), nestedOpen: nestedDrawerOpen() }),
    ({ mounted, node }) => {
      if (!mounted) {
        popupHeightRef = 0
        setPopupHeight(0)
        drawerCtx.onPopupHeightChange(0)
        return
      }

      if (!node) {
        return
      }

      removeCSSVariableInheritance()
      measureHeight(node)

      if (typeof ResizeObserver !== 'function') {
        return
      }

      const resizeObserver = new ResizeObserver(() => measureHeight(node))
      resizeObserver.observe(node)
      return () => {
        resizeObserver.disconnect()
      }
    },
  )

  createEffect(el, (node) => {
    if (!node) {
      return
    }

    const store = drawerCtx.nestedSwipeProgressStore
    const syncNestedSwipeProgress = () => {
      const progress = store.getSnapshot()
      if (progress > 0) {
        node.style.setProperty(DrawerBackdropCssVars.swipeProgress, `${progress}`)
      } else {
        node.style.setProperty(DrawerBackdropCssVars.swipeProgress, '0')
      }
    }

    syncNestedSwipeProgress()
    const unsubscribe = store.subscribe(syncNestedSwipeProgress)
    return () => {
      unsubscribe()
      node.style.setProperty(DrawerBackdropCssVars.swipeProgress, '0')
    }
  })

  createEffect(
    () => ({ isOpen: ctx.open(), frontmost: drawerCtx.frontmostHeight() }),
    ({ isOpen, frontmost }) => {
      if (!isOpen) {
        return
      }
      drawerCtx.notifyParentFrontmostHeight?.(frontmost)
      return () => {
        drawerCtx.notifyParentFrontmostHeight?.(0)
      }
    },
  )

  createEffect(
    () => ({ isOpen: ctx.open(), status: ctx.transitionStatus() }),
    ({ isOpen, status }) => {
      if (!drawerCtx.notifyParentHasNestedDrawer) {
        return
      }
      const present = isOpen || status === 'ending'
      drawerCtx.notifyParentHasNestedDrawer(present)
      return () => {
        drawerCtx.notifyParentHasNestedDrawer?.(false)
      }
    },
  )

  // Focus management: Drawer defaults initialFocus to the popup element itself.
  let previouslyFocused: HTMLElement | undefined
  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument
      previouslyFocused = doc.activeElement instanceof HTMLElement ? doc.activeElement : undefined

      const initFocus = untrack(() => props.initialFocus)
      if (initFocus !== false) {
        const custom = resolveTarget(initFocus)
        if (custom) {
          focusWithoutScrolling(custom)
        } else {
          focusWithoutScrolling(node)
        }
      }

      return () => {
        const finFocus = untrack(() => props.finalFocus)
        if (finFocus === false) {
          return
        }
        const customFinal = resolveTarget(finFocus)
        if (customFinal) {
          focusWithoutScrolling(customFinal)
          return
        }
        const trigger = untrack(ctx.triggerElement)
        if (trigger && focusTrigger(trigger)) {
          return
        }
        if (previouslyFocused && previouslyFocused.isConnected) {
          focusWithoutScrolling(previouslyFocused)
        }
      }
    },
  )

  // Escape key & outside-press dismissal
  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument

      const releaseKeyDown = attachEventListener(doc, 'keydown', (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) {
          return
        }
        if (!isTopOverlay(ctx.layerEntry)) {
          return
        }
        const details = createChangeEventDetails(
          REASONS.escapeKey,
          event,
          untrack(ctx.triggerElement),
        )
        ctx.setOpen(false, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      })

      const outsidePress = createOutsidePressHandlers({
        isEnabled: () =>
          drawerCtx.outsidePressEnabledRef.current &&
          !untrack(ctx.disablePointerDismissal) &&
          isTopOverlay(ctx.layerEntry),
        isInside: (target) => isInsideOverlayLayer(ctx.layerEntry, target),
        onPress: (event) => {
          ctx.setOpen(
            false,
            createChangeEventDetails(REASONS.outsidePress, event, untrack(ctx.triggerElement)),
          )
        },
      })

      const releasePointerDown = attachEventListener(
        doc,
        'pointerdown',
        outsidePress.pointerdown,
        true,
      )
      const releasePointerMove = attachEventListener(
        doc,
        'pointermove',
        outsidePress.pointermove,
        true,
      )
      const releasePointerUp = attachEventListener(doc, 'pointerup', outsidePress.pointerup, true)
      const releasePointerCancel = attachEventListener(
        doc,
        'pointercancel',
        outsidePress.pointercancel,
        true,
      )

      return () => {
        releaseKeyDown()
        releasePointerDown()
        releasePointerMove()
        releasePointerUp()
        releasePointerCancel()
        outsidePress.dispose()
      }
    },
  )

  const state: DrawerPopupState = {
    get open() {
      return ctx.open()
    },
    get nested() {
      return drawerCtx.nested()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
    get expanded() {
      return activeSnapPoint() === 1
    },
    get nestedDrawerOpen() {
      return nestedDrawerOpen()
    },
    get nestedDrawerSwiping() {
      return drawerCtx.nestedSwiping()
    },
    get swipeDirection() {
      return drawerCtx.swipeDirection()
    },
    get swiping() {
      return swiping()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const dir = drawerCtx.swipeDirection()
    const points = snapPoints()
    const offset = activeSnapPointOffset()
    const pHeight = popupHeight()
    const frontmost = drawerCtx.frontmostHeight()
    const status = ctx.transitionStatus()
    const hasNested = drawerCtx.hasNestedDrawer()
    const nestedCount = drawerCtx.nestedOpenDrawerCount()
    const isSwiping = swiping()
    const strength = swipeStrength()

    let popupHeightCssVarValue: string | undefined
    const shouldUseAutoHeight = !hasNested && status !== 'ending'
    if (pHeight && !shouldUseAutoHeight) {
      popupHeightCssVarValue = `${pHeight}px`
    }

    const shouldApplySnapPoints =
      Boolean(points && points.length > 0) && (dir === 'down' || dir === 'up')
    let snapPointOffsetValue: number | null = null
    if (shouldApplySnapPoints && offset !== null) {
      snapPointOffsetValue = dir === 'up' ? -offset : offset
    }

    let dragStyles: Record<string, string | number | undefined> = swipe
      ? { ...(swipe.getDragStyles() as Record<string, string | number | undefined>) }
      : {}

    if (shouldApplySnapPoints && dir === 'down') {
      const baseOffset = offset ?? 0
      const movementValue = Number.parseFloat(String(dragStyles[DrawerPopupCssVars.swipeMovementY]))

      if (isSwiping && Number.isFinite(movementValue)) {
        dragStyles = {
          ...dragStyles,
          transform: undefined,
          [DrawerPopupCssVars.swipeMovementY]: `${getSnapPointSwipeMovement(
            baseOffset,
            movementValue,
          )}px`,
        }
      } else {
        dragStyles = {
          ...dragStyles,
          transform: undefined,
        }
      }
    }

    const baseStyle: Record<string, string | number | undefined> = {
      ...dragStyles,
      [DrawerBackdropCssVars.swipeProgress]: '0',
      [DrawerPopupCssVars.nestedDrawers]: String(nestedCount),
      [DrawerPopupCssVars.height]: popupHeightCssVarValue,
      [DrawerPopupCssVars.snapPointOffset]:
        typeof snapPointOffsetValue === 'number' ? `${snapPointOffsetValue}px` : '0px',
      [DrawerPopupCssVars.frontmostHeight]: frontmost ? `${frontmost}px` : undefined,
      [DrawerPopupCssVars.swipeStrength]:
        typeof strength === 'number' && Number.isFinite(strength) && strength > 0
          ? `${strength}`
          : '1',
    }

    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      const cssVars = Object.entries(baseStyle)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${k}: ${v}`)
        .join('; ')
      return cssVars ? `${cssVars}; ${userStyle}` : userStyle
    }

    return {
      ...baseStyle,
      ...userStyle,
    } as JSX.CSSProperties
  }

  const rest = omit(
    props,
    'render',
    'initialFocus',
    'finalFocus',
    'class',
    'style',
    'ref',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DrawerPopupState) => JSX.Element)(
          p as Record<string, unknown>,
          state,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
      id={props.id ?? ctx.popupId()}
      role={ctx.role()}
      hidden={!ctx.mounted() ? true : undefined}
      aria-modal={ctx.modal() === true ? 'true' : undefined}
      aria-labelledby={ctx.titleId()}
      aria-describedby={ctx.descriptionId()}
      tabindex={-1}
      {...ctx.transition.dataAttrs}
      data-nested={drawerCtx.nested() ? '' : undefined}
      data-expanded={activeSnapPoint() === 1 ? '' : undefined}
      data-nested-drawer-open={nestedDrawerOpen() ? '' : undefined}
      data-nested-drawer-swiping={drawerCtx.nestedSwiping() ? '' : undefined}
      data-swipe-direction={drawerCtx.swipeDirection()}
      data-swiping={swiping() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={resolvedStyle()}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (COMPOSITE_KEYS.has(event.key)) {
          event.stopPropagation()
        }
        if (event.key === 'Tab' && ctx.modal() !== false) {
          const node = el()
          if (node) {
            containFocusInContainer(event, node)
          }
        }
      })}
    />
  )
}

export namespace DrawerPopup {
  export type Props = DrawerPopupProps
  export type State = DrawerPopupState
}
