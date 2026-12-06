import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { getFloatingArrowStyles, useFloatingPosition } from '../../internals/overlay/floating'
import type { FloatingArrowData } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useOptionalMenuPortalContext } from '../portal/MenuPortalContext'
import { useMenuRootContext } from '../root/MenuRootContext'

import { MenuPositionerProvider } from './MenuPositionerContext'

export type MenuCollisionBoundary =
  | 'clipping-ancestors'
  | Element
  | Array<Element>
  | { x: number; y: number; width: number; height: number }

export type MenuPositionerOffsetData = {
  anchor: { width: number; height: number }
  positioner: { width: number; height: number }
  side: Side
  align: Align
}

export type MenuPositionerOffset = number | ((data: MenuPositionerOffsetData) => number)

export interface MenuPositionerState extends Record<string, unknown> {
  /**
   * Whether the menu is currently open.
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
   * Whether the menu is nested inside another menu.
   */
  nested: boolean
  /**
   * Whether CSS transitions should be disabled.
   */
  instant: 'click' | 'dismiss' | undefined
}

export interface MenuPositionerProps extends BaseUIComponentProps<'div', MenuPositionerState> {
  /**
   * An element to position the popup against.
   * By default, the popup will be positioned against the trigger.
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
  sideOffset?: MenuPositionerOffset | undefined
  /**
   * How to align the popup relative to the specified side.
   * @default 'center'
   */
  align?: Align | undefined
  /**
   * Additional offset along the alignment axis in pixels.
   * @default 0
   */
  alignOffset?: MenuPositionerOffset | undefined
  /**
   * An element or a rectangle that delimits the area that the popup is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: MenuCollisionBoundary | undefined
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
 * Positions the menu popup against the trigger.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuPositioner(props: MenuPositionerProps): JSX.Element {
  const ctx = useMenuRootContext()
  const portalCtx = useOptionalMenuPortalContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const [arrowEl, setArrowEl] = createSignal<HTMLElement>()
  const [arrowData, setArrowData] = createSignal<FloatingArrowData>()

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      ctx.setPositionerElement(undefined)
    }
  })

  const isContextMenuRoot = createMemo(() => ctx.parent().type === 'context-menu')
  const requestedSide = createMemo<Side>(() => {
    if (props.side !== undefined) {
      return props.side
    }
    const p = ctx.parent()
    if (p.type === 'menu') {
      return 'right'
    }
    if (p.type === 'menubar') {
      return p.context.orientation() === 'vertical' ? 'right' : 'bottom'
    }
    return 'bottom'
  })
  const requestedAlign = createMemo<Align>(
    () => props.align ?? (ctx.parent().type !== undefined ? 'start' : 'center'),
  )

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  createEffect(
    () => ({ node: el(), mounted: ctx.mounted() }),
    ({ node, mounted }) => {
      if (!node || !mounted) {
        return
      }
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--positioner-width', `${rect.width}px`)
      node.style.setProperty('--positioner-height', `${rect.height}px`)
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

  function resolveOffset(offset: MenuPositionerOffset | undefined, fallback: number): number {
    if (typeof offset === 'number') {
      return offset
    }
    if (typeof offset === 'function') {
      const refEl = getReferenceElement()
      const anchorRect = refEl?.getBoundingClientRect()
      const posRect = untrack(el)?.getBoundingClientRect()
      return offset({
        anchor: { width: anchorRect?.width ?? 0, height: anchorRect?.height ?? 0 },
        positioner: { width: posRect?.width ?? 0, height: posRect?.height ?? 0 },
        side: untrack(ctx.side),
        align: untrack(ctx.align),
      })
    }
    return fallback
  }

  function getReferenceElement(): ReferenceElement | undefined {
    if (typeof props.anchor === 'function') {
      return props.anchor() ?? undefined
    }
    if (props.anchor) {
      return props.anchor
    }
    const p = untrack(ctx.parent)
    if (p.type === 'context-menu') {
      return p.context.anchor()
    }
    return ctx.triggerElement()
  }

  useFloatingPosition({
    open: ctx.mounted,
    floatingElement: el,
    contentElement: ctx.popupElement,
    arrowElement: arrowEl,
    arrowPadding: () => props.arrowPadding,
    getReferenceElement,
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => {
      const defaultSideOffset =
        isContextMenuRoot() && props.side === undefined && requestedAlign() !== 'center' ? -5 : 0
      return resolveOffset(props.sideOffset, defaultSideOffset)
    },
    shift: () => {
      const defaultAlignOffset =
        isContextMenuRoot() && props.side === undefined && requestedAlign() !== 'center' ? 2 : 0
      return resolveOffset(props.alignOffset, defaultAlignOffset)
    },
    overflowPadding: resolvedCollisionPadding,
    positionMethod: () => (isContextMenuRoot() ? 'fixed' : props.positionMethod),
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
      ctx.setSide(parsed.side)
      ctx.setAlign(parsed.align)
    },
    onPositionedChange() {
      const node = untrack(el)
      if (node && (untrack(isContextMenuRoot) || props.positionMethod === 'fixed')) {
        node.style.position = 'fixed'
      }
    },
  })

  createEffect(
    () => ({
      node: el(),
      pos: isContextMenuRoot() ? 'fixed' : (props.positionMethod ?? 'absolute'),
      mounted: ctx.mounted(),
    }),
    ({ node, pos }) => {
      if (node) {
        node.style.position = pos
      }
    },
  )

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0
  const setArrowElement = (node: HTMLElement | undefined): void => {
    setArrowEl(node)
  }

  const state = (): MenuPositionerState => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    anchorHidden: anchorHidden(),
    nested: ctx.nested(),
    instant: undefined,
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = isContextMenuRoot() ? 'fixed' : (props.positionMethod ?? 'absolute')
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
        (props.render as (p: Record<string, unknown>, s: MenuPositionerState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  const keepMounted = () => Boolean(portalCtx?.keepMounted())
  const isHidden = () => keepMounted() && !ctx.mounted()

  return (
    <MenuPositionerProvider
      value={{
        side: ctx.side,
        align: ctx.align,
        arrowUncentered,
        arrowStyles,
        setArrowElement,
      }}
    >
      <Render
        role="presentation"
        hidden={isHidden() ? true : undefined}
        data-rootownerid={ctx.rootId()}
        data-open={ctx.open() ? '' : undefined}
        data-closed={ctx.open() ? undefined : ''}
        data-nested={ctx.nested() ? '' : undefined}
        data-side={ctx.side()}
        data-align={ctx.align()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </MenuPositionerProvider>
  )
}

export namespace MenuPositioner {
  export type Props = MenuPositionerProps
  export type State = MenuPositionerState
}
