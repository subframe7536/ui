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
  PositionMethod,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useTooltipPortalContext } from '../portal/TooltipPortalContext'
import { useTooltipRootContext } from '../root/TooltipRootContext'

import { TooltipPositionerProvider } from './TooltipPositionerContext'

export interface TooltipPositionerState extends Record<string, unknown> {
  /**
   * Whether the tooltip is currently open.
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
  instant: string | undefined
}

export interface TooltipPositionerProps extends BaseUIComponentProps<
  'div',
  TooltipPositionerState
> {
  /**
   * Which side of the anchor element to align the popup against.
   * May automatically change to avoid collisions.
   * @default 'top'
   */
  side?: Side | undefined
  /**
   * How to align the popup relative to the specified side.
   * @default 'center'
   */
  align?: Align | undefined
  /**
   * Distance between the anchor and the popup in pixels.
   * @default 0
   */
  sideOffset?: number | undefined
  /**
   * Additional offset along the alignment axis in pixels.
   * @default 0
   */
  alignOffset?: number | undefined
  /**
   * Additional space to maintain from the edge of the collision boundary.
   * @default 5
   */
  collisionPadding?: number | undefined
  /**
   * An element or a rectangle that delimits the area that the popup is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: 'clipping-ancestors' | Element | Array<Element> | undefined
  /**
   * Whether to maintain the popup in the viewport after the anchor element was scrolled out of view.
   * @default false
   */
  sticky?: boolean | undefined
  /**
   * Minimum distance to maintain between the arrow and the edges of the popup.
   * @default 5
   */
  arrowPadding?: number | undefined
  /**
   * Determines whether the popup should be hidden when the anchor is scrolled out of view.
   * @default false
   */
  hideWhenDetached?: boolean | undefined
  /**
   * An element to position the popup against.
   */
  anchor?: ReferenceElement | (() => ReferenceElement | undefined) | undefined
  /**
   * Determines which CSS `position` property to use.
   * @default 'absolute'
   */
  positionMethod?: PositionMethod | undefined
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
 * Positions the tooltip against the trigger.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipPositioner(props: TooltipPositionerProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const keepMounted = useTooltipPortalContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)
  const [arrowEl, setArrowEl] = createSignal<HTMLElement | undefined>(undefined)
  const [arrowData, setArrowData] = createSignal<FloatingArrowData | undefined>(undefined)
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      ctx.setPositionerElement(undefined)
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'top')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')
  const [actualSide, setActualSide] = createSignal<Side | undefined>(undefined)
  const [actualAlign, setActualAlign] = createSignal<Align | undefined>(undefined)

  const resolvedSide = createMemo<Side>(() => actualSide() ?? requestedSide())
  const resolvedAlign = createMemo<Align>(() => actualAlign() ?? requestedAlign())

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    () => {
      setActualSide(undefined)
      setActualAlign(undefined)
    },
  )

  createEffect(
    () => ({ s: resolvedSide(), a: resolvedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  const getReferenceElement = (): ReferenceElement | undefined => {
    const baseAnchor =
      typeof props.anchor === 'function' ? props.anchor() : (props.anchor ?? ctx.triggerElement())
    const axis = ctx.trackCursorAxis()
    const coords = ctx.cursorCoords()
    if (axis !== 'none' && coords && baseAnchor) {
      const rect = baseAnchor.getBoundingClientRect()
      const x = axis === 'x' || axis === 'both' ? coords.x : rect.x
      const y = axis === 'y' || axis === 'both' ? coords.y : rect.y
      const width = axis === 'x' || axis === 'both' ? 0 : rect.width
      const height = axis === 'y' || axis === 'both' ? 0 : rect.height
      return {
        getBoundingClientRect: () => new DOMRect(x, y, width, height),
        contextElement: baseAnchor instanceof Element ? baseAnchor : undefined,
      }
    }
    return baseAnchor
  }

  useFloatingPosition({
    open: ctx.mounted,
    floatingElement: el,
    contentElement: el,
    arrowElement: arrowEl,
    arrowPadding: () => props.arrowPadding,
    getReferenceElement,
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => props.sideOffset ?? 0,
    shift: () => props.alignOffset ?? 0,
    overflowPadding: () => props.collisionPadding ?? 5,
    positionMethod: () => props.positionMethod,
    collisionBoundary: () => props.collisionBoundary,
    collisionAvoidance: () => props.collisionAvoidance,
    disableAnchorTracking: () => Boolean(props.disableAnchorTracking),
    flip: () => true,
    slide: () => true,
    overlap: () => Boolean(props.sticky),
    hideWhenDetached: () => Boolean(props.hideWhenDetached),
    sameWidth: () => false,
    onArrowPositionChange: setArrowData,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      setActualSide(parsed.side)
      setActualAlign(parsed.align)
    },
    onPositionedChange() {
      const node = untrack(el)
      if (node) {
        const rect = node.getBoundingClientRect()
        node.style.setProperty('--positioner-width', `${rect.width}px`)
        node.style.setProperty('--positioner-height', `${rect.height}px`)
      }
    },
  })

  const instant = createMemo<string | undefined>(() =>
    ctx.trackCursorAxis() !== 'none' ? 'tracking-cursor' : ctx.instantType(),
  )

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))

  const positionerContextValue = {
    side: resolvedSide,
    align: resolvedAlign,
    arrowRef: (node: HTMLElement | undefined) => setArrowEl(node),
    arrowUncentered,
    arrowStyles,
  }

  const state = (): TooltipPositionerState => ({
    open: ctx.open(),
    side: resolvedSide(),
    align: resolvedAlign(),
    anchorHidden: anchorHidden(),
    instant: instant(),
  })

  const isInert = createMemo(
    () => !ctx.open() || ctx.trackCursorAxis() === 'both' || ctx.disableHoverablePopup(),
  )

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = props.positionMethod ?? 'absolute'
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    const pointerEvents = isInert() ? 'none' : undefined
    if (typeof userStyle === 'string') {
      const pe = pointerEvents ? `pointer-events:${pointerEvents};` : ''
      return `position:${pos};top:0;left:0;${pe}${userStyle}`
    }
    return {
      position: pos,
      top: '0',
      left: '0',
      ...(pointerEvents ? { 'pointer-events': pointerEvents } : {}),
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'side',
    'align',
    'sideOffset',
    'alignOffset',
    'collisionPadding',
    'collisionBoundary',
    'sticky',
    'arrowPadding',
    'hideWhenDetached',
    'anchor',
    'class',
    'style',
    'ref',
    'positionMethod',
    'disableAnchorTracking',
    'collisionAvoidance',
  )

  const reactiveState: TooltipPositionerState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return resolvedSide()
    },
    get align() {
      return resolvedAlign()
    },
    get anchorHidden() {
      return anchorHidden()
    },
    get instant() {
      return instant()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TooltipPositionerState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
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
    <TooltipPositionerProvider value={positionerContextValue}>
      <Render
        role="presentation"
        hidden={keepMounted() && !ctx.mounted() ? true : undefined}
        data-open={ctx.open() ? '' : undefined}
        data-closed={ctx.open() ? undefined : ''}
        data-side={resolvedSide()}
        data-align={resolvedAlign()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        data-instant={instant()}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </TooltipPositionerProvider>
  )
}

export namespace TooltipPositioner {
  export type State = TooltipPositionerState
  export type Props = TooltipPositionerProps
}
