import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { getFloatingArrowStyles, useFloatingPosition } from '../../internals/overlay/floating'
import type { FloatingArrowData } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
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

  const [el, setEl] = createSignal<HTMLElement>()
  const [arrowEl, setArrowEl] = createSignal<HTMLElement>()
  const [arrowData, setArrowData] = createSignal<FloatingArrowData>()

  const initialInstantTimeout = createTimeout()
  const resizeTimeout = createTimeout()

  // When the menu is initially open, disable the positioner's transition for one tick
  // so a default value does not animate in from the unpositioned portal state.
  const [instant, setInstant] = createSignal(untrack(root.open))
  let needsInitialInstantReset = untrack(root.open)

  createEffect(el, (node) => {
    root.setPositionerElement(node)
    return () => {
      root.setPositionerElement(undefined)
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      root.setSide(s)
      root.setAlign(a)
    },
  )

  createEffect(
    () => ({ isOpen: root.open(), node: el() }),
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

  const resolvedCollisionPadding = createMemo(() => {
    const pad = props.collisionPadding
    if (typeof pad === 'number') {
      return pad
    }
    if (pad && typeof pad === 'object') {
      return pad.top ?? pad.right ?? pad.bottom ?? pad.left ?? 5
    }
    return 5
  })

  useFloatingPosition({
    open: root.mounted,
    floatingElement: el,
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
    overflowPadding: resolvedCollisionPadding,
    positionMethod: () => props.positionMethod,
    collisionBoundary: () => props.collisionBoundary,
    collisionAvoidance: () => props.collisionAvoidance,
    disableAnchorTracking: () => Boolean(props.disableAnchorTracking),
    flip: () => true,
    slide: () => true,
    overlap: () => Boolean(props.sticky),
    sameWidth: () => false,
    onArrowPositionChange: setArrowData,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      root.setSide(parsed.side)
      root.setAlign(parsed.align)
    },
    onPositionedChange() {},
  })

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0
  const setArrowElement = (node: HTMLElement | undefined): void => {
    setArrowEl(node)
  }

  const state = (): NavigationMenuPositionerState => ({
    open: root.open(),
    side: root.side(),
    align: root.align(),
    anchorHidden: anchorHidden(),
    instant: instant(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = props.positionMethod ?? 'absolute'
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:${pos};top:0;left:0;${userStyle}`
    }
    return {
      position: pos,
      top: '0',
      left: '0',
      ...userStyle,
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
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (
            p: Record<string, unknown>,
            s: NavigationMenuPositionerState,
          ) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <NavigationMenuPositionerProvider
      value={{
        side: root.side,
        align: root.align,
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
        data-side={root.side()}
        data-align={root.align()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        data-instant={instant() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </NavigationMenuPositionerProvider>
  )
}

export namespace NavigationMenuPositioner {
  export type State = NavigationMenuPositionerState
  export type Props = NavigationMenuPositionerProps
}
