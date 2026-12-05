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
import { useOptionalPopoverPortalContext } from '../portal/PopoverPortalContext'
import { usePopoverContext } from '../root/PopoverRootContext'
import type { PopoverInstantType } from '../root/PopoverRootContext'

import { PopoverPositionerProvider } from './PopoverPositionerContext'

export type PopoverCollisionBoundary =
  | 'clipping-ancestors'
  | Element
  | Array<Element>
  | { x: number; y: number; width: number; height: number }

export interface PopoverPositionerState extends Record<string, unknown> {
  /**
   * Whether the popover is currently open.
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
  instant: PopoverInstantType
}

export interface PopoverPositionerProps extends BaseUIComponentProps<
  'div',
  PopoverPositionerState
> {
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
  collisionBoundary?: PopoverCollisionBoundary | undefined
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
 * Positions the popover against the trigger.
 * Renders a `<div>` element.
 */
export function PopoverPositioner(props: PopoverPositionerProps): JSX.Element {
  const ctx = usePopoverContext()
  const portalCtx = useOptionalPopoverPortalContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const [arrowEl, setArrowEl] = createSignal<HTMLElement>()
  const [arrowData, setArrowData] = createSignal<FloatingArrowData>()

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      ctx.setPositionerElement(undefined)
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  // Expose --positioner-width and --positioner-height when mounted.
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

  useFloatingPosition({
    open: ctx.mounted,
    floatingElement: el,
    contentElement: ctx.popupElement,
    arrowElement: arrowEl,
    arrowPadding: () => props.arrowPadding,
    getReferenceElement: () => {
      if (typeof props.anchor === 'function') {
        return props.anchor() ?? undefined
      }
      if (props.anchor) {
        return props.anchor
      }
      return ctx.triggerElement()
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
      ctx.setSide(parsed.side)
      ctx.setAlign(parsed.align)
    },
    onPositionedChange() {},
  })

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0
  const setArrowElement = (node: HTMLElement | undefined): void => {
    setArrowEl(node)
  }

  const state = (): PopoverPositionerState => ({
    open: ctx.open(),
    side: props.side ?? ctx.side(),
    align: props.align ?? ctx.align(),
    anchorHidden: anchorHidden(),
    instant: ctx.instantType(),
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
        (props.render as (p: Record<string, unknown>, s: PopoverPositionerState) => JSX.Element)(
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

  const isHidden = () => (!ctx.mounted() && portalCtx?.keepMounted() ? true : undefined)

  return (
    <PopoverPositionerProvider
      value={{
        side: ctx.side,
        align: ctx.align,
        anchorHidden,
        arrowUncentered,
        arrowStyles,
        setArrowElement,
      }}
    >
      <Render
        role="presentation"
        hidden={isHidden()}
        data-open={ctx.open() ? '' : undefined}
        data-closed={ctx.open() ? undefined : ''}
        data-side={ctx.side()}
        data-align={ctx.align()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </PopoverPositionerProvider>
  )
}

export namespace PopoverPositioner {
  export type Props = PopoverPositionerProps
  export type State = PopoverPositionerState
}
