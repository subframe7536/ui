import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { getFloatingArrowStyles, useFloatingPosition } from '../../internals/overlay/floating'
import type { FloatingArrowData } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useNavigationMenuPortalContext } from '../portal/NavigationMenuPortalContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import { disableFocusInside, enableFocusInside, isOutsideFocusEvent } from '../utils/focusGuards'

import { NavigationMenuPositionerProvider } from './NavigationMenuPositionerContext'

export type NavigationMenuCollisionBoundary =
  | 'clipping-ancestors'
  | Element
  | Array<Element>
  | { x: number; y: number; width: number; height: number }

export interface NavigationMenuPositionerState extends Record<string, unknown> {
  /**
   * Whether the navigation menu is currently open.
   */
  open: boolean
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the anchor element is hidden.
   */
  anchorHidden: boolean
  /**
   * Whether CSS transitions should be disabled.
   */
  instant: boolean
}

export interface NavigationMenuPositionerProps extends BaseUIComponentProps<
  'div',
  NavigationMenuPositionerState
> {
  /**
   * An element to position the popup against.
   * By default, the popup will be positioned against the active trigger.
   */
  anchor?: ReferenceElement | (() => ReferenceElement | undefined) | null | undefined
  /**
   * Determines which CSS `position` property to use.
   * @default 'absolute'
   */
  positionMethod?: 'absolute' | 'fixed' | undefined
  /**
   * Which side of the anchor element to align the popup against.
   * May automatically change to avoid collisions.
   * @default 'bottom'
   */
  side?: Side | undefined
  /**
   * Distance between the anchor and the popup in pixels.
   * @default 0
   */
  sideOffset?: number | undefined
  /**
   * How to align the popup relative to the specified side.
   * @default 'center'
   */
  align?: Align | undefined
  /**
   * Additional offset along the alignment axis in pixels.
   * @default 0
   */
  alignOffset?: number | undefined
  /**
   * An element or a rectangle that delimits the area that the popup is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: NavigationMenuCollisionBoundary | undefined
  /**
   * Additional space to maintain from the edge of the collision boundary.
   * @default 5
   */
  collisionPadding?:
    | number
    | { top?: number; right?: number; bottom?: number; left?: number }
    | undefined
  /**
   * Minimum distance to maintain between the arrow and the edges of the popup.
   * @default 5
   */
  arrowPadding?: number | undefined
  /**
   * Whether to maintain the popup in the viewport after the anchor element was scrolled out of view.
   * @default false
   */
  sticky?: boolean | undefined
  /**
   * Whether to disable the popup tracking any layout shift of its positioning anchor.
   * @default false
   */
  disableAnchorTracking?: boolean | undefined
  /**
   * Determines how to handle collisions when positioning the popup.
   */
  collisionAvoidance?: CollisionAvoidance | undefined
}

const anchorHidden = (): boolean => false

const POPUP_COLLISION_AVOIDANCE: CollisionAvoidance = {
  side: 'flip',
  align: 'shift',
  fallbackAxisSide: 'start',
}

const DROPDOWN_COLLISION_AVOIDANCE: CollisionAvoidance = {
  side: 'flip',
  align: 'shift',
  fallbackAxisSide: 'none',
}

/**
 * Positions the navigation menu against the currently active trigger.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuPositioner(props: NavigationMenuPositionerProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  // Enforce placement inside <NavigationMenu.Portal>.
  useNavigationMenuPortalContext()

  const [arrowEl, setArrowEl] = createSignal<HTMLElement>()
  const [arrowData, setArrowData] = createSignal<FloatingArrowData>()
  const [positionedWhileMounted, setPositionedWhileMounted] = createSignal(false)
  const [placedSide, setPlacedSide] = createSignal<Side>()
  const [placedAlign, setPlacedAlign] = createSignal<Align>()

  const hasPositioned = (): boolean => root.mounted() && positionedWhileMounted()

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')
  const side = (): Side => placedSide() ?? requestedSide()
  const align = (): Align => placedAlign() ?? requestedAlign()

  root.setSideGetter(() => untrack(side))

  const initialInstantTimeout = createTimeout()
  const resizeTimeout = createTimeout()

  // When the menu is initially open, disable the positioner's transition for one tick
  // so a default value does not animate in from the unpositioned portal state.
  const [instant, setInstant] = createSignal(untrack(root.open))
  let needsInitialInstantReset = untrack(root.open)

  onCleanup(() => {
    initialInstantTimeout.clear()
    resizeTimeout.clear()
    root.setSideGetter(undefined)
    root.setPositionerElement(undefined)
  })

  createEffect(root.positionerElement, (node) => {
    if (!node) {
      return
    }

    // Make sure elements inside the portal element are tabbable only when the
    // portal has already been focused, either by tabbing into a focus trap
    // element outside or using the mouse.
    const onFocus = (event: FocusEvent): void => {
      if (isOutsideFocusEvent(event)) {
        const manageFocus = event.type === 'focusin' ? enableFocusInside : disableFocusInside
        manageFocus(node)
      }
    }

    // Listen on the capture phase so they run before the focus trap elements' onFocus prop.
    const releaseFocusIn = attachEventListener(node, 'focusin', onFocus, true)
    const releaseFocusOut = attachEventListener(node, 'focusout', onFocus, true)

    return () => {
      releaseFocusIn()
      releaseFocusOut()
    }
  })

  createEffect(
    () => ({ isOpen: root.open(), node: root.positionerElement() }),
    ({ isOpen, node }) => {
      if (!isOpen) {
        return
      }

      if (needsInitialInstantReset) {
        initialInstantTimeout.start(0, () => {
          needsInitialInstantReset = false
          if (!resizeTimeout.isStarted()) {
            setInstant(false)
          }
        })
      }

      const win = node?.ownerDocument.defaultView ?? window
      return attachEventListener(win, 'resize', () => {
        setInstant(true)
        resizeTimeout.start(100, () => {
          setInstant(false)
        })
      })
    },
  )

  useFloatingPosition({
    open: root.mounted,
    floatingElement: root.positionerElement,
    contentElement: root.popupElement,
    arrowElement: arrowEl,
    arrowPadding: () => props.arrowPadding,
    getReferenceElement: () => {
      if (typeof props.anchor === 'function') {
        return props.anchor() ?? undefined
      }
      if (props.anchor) {
        return props.anchor
      }
      return root.activeTriggerElement()
    },
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => props.sideOffset ?? 0,
    shift: () => props.alignOffset ?? 0,
    overflowPadding: () => props.collisionPadding ?? 5,
    positionMethod: () => props.positionMethod,
    collisionBoundary: () => props.collisionBoundary,
    collisionAvoidance: () =>
      props.collisionAvoidance ??
      (root.nested() ? POPUP_COLLISION_AVOIDANCE : DROPDOWN_COLLISION_AVOIDANCE),
    disableAnchorTracking: () => Boolean(props.disableAnchorTracking),
    flip: () => true,
    slide: () => true,
    overlap: () => Boolean(props.sticky),
    sameWidth: () => false,
    useOffsetPosition: () => true,
    onArrowPositionChange: setArrowData,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      setPlacedSide(parsed.side)
      setPlacedAlign(parsed.align)
    },
    onPositionedChange(isPositioned) {
      if (isPositioned) {
        setPositionedWhileMounted(true)
      } else if (!untrack(root.mounted)) {
        setPositionedWhileMounted(false)
      }
    },
  })

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0
  const setArrowElement = (node: HTMLElement | undefined): void => {
    setArrowEl(node)
  }

  const state = (): NavigationMenuPositionerState => ({
    open: root.open(),
    side: side(),
    align: align(),
    anchorHidden: anchorHidden(),
    instant: instant(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = props.positionMethod ?? 'absolute'
    const disableTransition = !hasPositioned() || root.transitionStatus() === 'starting'
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const transitionPrefix = disableTransition ? 'transition:none;' : ''
      return `position:${pos};${transitionPrefix}${userStyle}`
    }
    return {
      position: pos,
      ...(disableTransition ? { transition: 'none' } : undefined),
      ...userStyle,
    }
  }

  const handleMouseEnter = (): void => {
    root.cancelHoverClose()
    root.restoreOutsidePointerEvents()
  }

  const handleMouseLeave = (event: MouseEvent): void => {
    if (!untrack(root.open)) {
      return
    }
    const related = event.relatedTarget
    const rootEl = untrack(root.rootElement)
    const positionerEl = untrack(root.positionerElement)
    const popupEl = untrack(root.popupElement)
    if (
      isNode(related) &&
      ((positionerEl && containsComposed(positionerEl, related)) ||
        (popupEl && containsComposed(popupEl, related)) ||
        (rootEl && containsComposed(rootEl, related)) ||
        root.descendantContains(related))
    ) {
      return
    }
    if (untrack(root.openReason) === REASONS.triggerHover) {
      root.scheduleHoverClose(untrack(root.closeDelay), event)
    }
  }

  const rest = omit(
    props,
    'render',
    'anchor',
    'positionMethod',
    'side',
    'sideOffset',
    'align',
    'alignOffset',
    'collisionBoundary',
    'collisionPadding',
    'arrowPadding',
    'sticky',
    'disableAnchorTracking',
    'class',
    'style',
    'ref',
    'collisionAvoidance',
    'onMouseEnter',
    'onMouseLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (
          renderProp as (
            p: Record<string, unknown>,
            s: NavigationMenuPositionerState,
          ) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <NavigationMenuPositionerProvider
      value={{
        side,
        align,
        anchorHidden,
        arrowUncentered,
        arrowStyles,
        setArrowElement,
      }}
    >
      <Render
        role="presentation"
        hidden={!root.mounted() ? true : undefined}
        inert={!root.open() ? true : undefined}
        data-open={root.open() ? '' : undefined}
        data-closed={root.open() ? undefined : ''}
        data-side={side()}
        data-align={align()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        data-instant={instant() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => root.setPositionerElement(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onMouseEnter={
          composeHandlers(
            props.onMouseEnter,
            handleMouseEnter,
          ) as ElementPropsOf<'div'>['onMouseEnter']
        }
        onMouseLeave={
          composeHandlers(
            props.onMouseLeave,
            handleMouseLeave,
          ) as ElementPropsOf<'div'>['onMouseLeave']
        }
      />
    </NavigationMenuPositionerProvider>
  )
}

export namespace NavigationMenuPositioner {
  export type State = NavigationMenuPositionerState
  export type Props = NavigationMenuPositionerProps
}
