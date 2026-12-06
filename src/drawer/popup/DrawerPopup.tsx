import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createDialogPopupBehavior } from '../../dialog/popup/createDialogPopupBehavior'
import type { FocusTarget } from '../../dialog/popup/DialogPopup'
import { useDialogPortalContext } from '../../dialog/portal/DialogPortalContext'
import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import * as DrawerBackdropCssVars from '../backdrop/DrawerBackdropCssVars'
import { useDrawerRootContext } from '../root/DrawerRootContext'
import type { DrawerSwipeDirection } from '../root/DrawerRootContext'
import { getSnapPointSwipeMovement } from '../root/useDrawerSnapPoints'

import * as DrawerPopupCssVars from './DrawerPopupCssVars'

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
  const swipe = drawerCtx.viewportSwipe
  const { snapPoints, activeSnapPoint, activeSnapPointOffset } = drawerCtx.snapPointsController

  const { el, setEl, handleKeyDown } = createDialogPopupBehavior({
    ctx,
    id: () => (typeof props.id === 'string' ? props.id : undefined),
    initialFocus: () => props.initialFocus,
    finalFocus: () => props.finalFocus,
    defaultInitialFocus: 'popup',
    isOutsidePressEnabled: () => drawerCtx.outsidePressEnabledRef.current,
  })
  const [popupHeight, setPopupHeight] = createSignal(0)
  let popupHeightRef = 0

  const nestedDrawerOpen = createMemo(() => drawerCtx.nestedChannel.openCount() > 0)
  const swiping = () => swipe()?.swiping() ?? false
  const swipeStrength = () => swipe()?.swipeStrength() ?? null

  function measureHeight(node: HTMLElement | undefined) {
    if (!node) {
      return
    }

    const offsetHeight = node.offsetHeight
    const frontmost = untrack(drawerCtx.frontmostHeight)
    const hasNested = untrack(drawerCtx.nestedChannel.hasNestedDrawer)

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

  createEffect(
    () => ({ node: el(), progress: drawerCtx.nestedChannel.swipeProgress() }),
    ({ node, progress }) => {
      if (!node) {
        return
      }
      node.style.setProperty(
        DrawerBackdropCssVars.swipeProgress,
        progress > 0 ? `${progress}` : '0',
      )
      return () => {
        node.style.setProperty(DrawerBackdropCssVars.swipeProgress, '0')
      }
    },
  )

  createEffect(
    () => ({ isOpen: ctx.open(), frontmost: drawerCtx.frontmostHeight() }),
    ({ isOpen, frontmost }) => {
      if (!isOpen) {
        return
      }
      drawerCtx.nestedChannel.parent?.reportFrontmostHeight(frontmost)
      return () => {
        drawerCtx.nestedChannel.parent?.reportFrontmostHeight(0)
      }
    },
  )

  createEffect(
    () => ({ isOpen: ctx.open(), status: ctx.transitionStatus() }),
    ({ isOpen, status }) => {
      const parentChannel = drawerCtx.nestedChannel.parent
      if (!parentChannel) {
        return
      }
      const present = isOpen || status === 'ending'
      parentChannel.reportPresence(present)
      return () => {
        parentChannel.reportPresence(false)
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
      return drawerCtx.nestedChannel.swiping()
    },
    get swipeDirection() {
      return drawerCtx.swipeDirection()
    },
    get swiping() {
      return swiping()
    },
  }

  const baseStyle = (): JSX.CSSProperties => {
    const dir = drawerCtx.swipeDirection()
    const points = snapPoints()
    const offset = activeSnapPointOffset()
    const pHeight = popupHeight()
    const frontmost = drawerCtx.frontmostHeight()
    const status = ctx.transitionStatus()
    const hasNested = drawerCtx.nestedChannel.hasNestedDrawer()
    const nestedCount = drawerCtx.nestedChannel.openCount()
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

    const currentSwipe = swipe()
    let dragStyles: Record<string, string | number | undefined> = currentSwipe
      ? { ...(currentSwipe.getDragStyles() as Record<string, string | number | undefined>) }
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

    return {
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
    } as JSX.CSSProperties
  }

  const rest = omit(props, 'initialFocus', 'finalFocus', 'ref', 'onKeyDown')

  return (
    <Render
      defaultTag="div"
      state={state}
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
      data-nested-drawer-swiping={drawerCtx.nestedChannel.swiping() ? '' : undefined}
      data-swipe-direction={drawerCtx.swipeDirection()}
      data-swiping={swiping() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      baseStyle={baseStyle()}
      onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
    />
  )
}

export namespace DrawerPopup {
  export type Props = DrawerPopupProps
  export type State = DrawerPopupState
}
