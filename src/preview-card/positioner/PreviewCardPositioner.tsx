import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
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
import { usePreviewCardPortalContext } from '../portal/PreviewCardPortalContext'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'
import type { PreviewCardInstantType } from '../root/PreviewCardRootContext'

import { PreviewCardPositionerProvider } from './PreviewCardPositionerContext'

export type PreviewCardCollisionBoundary =
  | 'clipping-ancestors'
  | Element
  | Array<Element>
  | { x: number; y: number; width: number; height: number }

export interface PreviewCardPositionerState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open.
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
   * Whether transitions should be skipped.
   */
  instant: PreviewCardInstantType
}

export interface PreviewCardPositionerProps extends BaseUIComponentProps<
  'div',
  PreviewCardPositionerState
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
  collisionBoundary?: PreviewCardCollisionBoundary | undefined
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
   * Determines whether the popup should be hidden when the anchor is scrolled out of view.
   * @default false
   */
  hideWhenDetached?: boolean | undefined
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
 * Positions the popup against the trigger.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardPositioner(props: PreviewCardPositionerProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  const keepMounted = usePreviewCardPortalContext()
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

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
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
    contentElement: el,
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
    hideWhenDetached: () => Boolean(props.hideWhenDetached),
    inline: ctx.inlineRectCoords,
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

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))

  const positionerContextValue = {
    side: resolvedSide,
    align: resolvedAlign,
    arrowRef: (node: HTMLElement | undefined) => setArrowEl(node),
    arrowUncentered,
    arrowStyles,
  }

  const handleMouseEnter = () => {
    ctx.setIsPointerInPopup(true)
    ctx.cancelPendingClose()
    ctx.stopSafePolygonTracking()
    ctx.notifyAncestorPointerEnter()
  }

  const handleMouseLeave = (event: MouseEvent) => {
    ctx.setIsPointerInPopup(false)
    ctx.handleSubtreeMouseLeave(event)
  }

  const state = (): PreviewCardPositionerState => ({
    open: ctx.open(),
    side: resolvedSide(),
    align: resolvedAlign(),
    anchorHidden: anchorHidden(),
    instant: ctx.instantType(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = props.positionMethod ?? 'absolute'
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    const pointerEvents = !ctx.open() ? 'none' : undefined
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
    'hideWhenDetached',
    'disableAnchorTracking',
    'class',
    'style',
    'ref',
    'onMouseEnter',
    'onMouseLeave',
    'collisionAvoidance',
  )

  const reactiveState: PreviewCardPositionerState = {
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
      return ctx.instantType()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (p: Record<string, unknown>, s: PreviewCardPositionerState) => JSX.Element
        )(p as Record<string, unknown>, reactiveState),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <PreviewCardPositionerProvider value={positionerContextValue}>
      <Render
        role="presentation"
        hidden={keepMounted() && !ctx.mounted() ? true : undefined}
        data-open={ctx.open() ? '' : undefined}
        data-closed={ctx.open() ? undefined : ''}
        data-side={resolvedSide()}
        data-align={resolvedAlign()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        data-instant={ctx.instantType()}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onMouseEnter={composeHandlers(props.onMouseEnter, handleMouseEnter)}
        onMouseLeave={composeHandlers(props.onMouseLeave, handleMouseLeave)}
      />
    </PreviewCardPositionerProvider>
  )
}

export namespace PreviewCardPositioner {
  export type State = PreviewCardPositionerState
  export type Props = PreviewCardPositionerProps
}
