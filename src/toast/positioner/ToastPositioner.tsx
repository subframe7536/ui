import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { isElement } from '../../internals/overlay/dom'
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
import { useToastProviderContext } from '../provider/ToastProviderContext'
import * as ToastRootCssVars from '../root/ToastRootCssVars'
import type { ToastObject } from '../useToastManager'

import { ToastPositionerContext } from './ToastPositionerContext'

export type ToastCollisionBoundary =
  | 'clipping-ancestors'
  | Element
  | Array<Element>
  | { x: number; y: number; width: number; height: number }

export interface ToastPositionerState extends Record<string, unknown> {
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
}

export interface ToastPositionerProps extends BaseUIComponentProps<'div', ToastPositionerState> {
  /**
   * An element to position the toast against.
   */
  anchor?: Element | null | undefined
  /**
   * Determines which CSS `position` property to use.
   * @default 'absolute'
   */
  positionMethod?: 'absolute' | 'fixed' | undefined
  /**
   * Which side of the anchor element to align the toast against.
   * May automatically change to avoid collisions.
   * @default 'top'
   */
  side?: Side | undefined
  /**
   * Distance between the anchor and the toast in pixels.
   * @default 0
   */
  sideOffset?: number | undefined
  /**
   * How to align the toast relative to the specified side.
   * @default 'center'
   */
  align?: Align | undefined
  /**
   * Additional offset along the alignment axis in pixels.
   * @default 0
   */
  alignOffset?: number | undefined
  /**
   * An element or a rectangle that delimits the area that the toast is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: ToastCollisionBoundary | undefined
  /**
   * Additional space to maintain from the edge of the collision boundary.
   * @default 5
   */
  collisionPadding?:
    | number
    | { top?: number; right?: number; bottom?: number; left?: number }
    | undefined
  /**
   * Minimum distance to maintain between the arrow and the edges of the toast.
   * @default 5
   */
  arrowPadding?: number | undefined
  /**
   * Whether to maintain the toast in the viewport after the anchor element was scrolled out of view.
   * @default false
   */
  sticky?: boolean | undefined
  /**
   * Whether to disable the toast tracking any layout shift of its positioning anchor.
   * @default false
   */
  disableAnchorTracking?: boolean | undefined
  /**
   * The toast object associated with the positioner.
   */
  toast: ToastObject<any>
  /**
   * Determines how to handle collisions when positioning the popup.
   */
  collisionAvoidance?: CollisionAvoidance | undefined
}

const anchorHidden = (): boolean => false

/**
 * Positions the toast against the anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastPositioner(props: ToastPositionerProps): JSX.Element {
  const ctx = useToastProviderContext()
  const [el, setEl] = createSignal<HTMLDivElement | undefined>(undefined)
  const [arrowEl, setArrowEl] = createSignal<HTMLElement | undefined>(undefined)
  const [arrowData, setArrowData] = createSignal<FloatingArrowData | undefined>(undefined)
  const [side, setSide] = createSignal<Side>('top')
  const [align, setAlign] = createSignal<Align>('center')

  const toast = () => props.toast
  const positionerProps = () => toast().positionerProps

  const requestedSide = createMemo<Side>(() => props.side ?? positionerProps()?.side ?? 'top')
  const requestedAlign = createMemo<Align>(
    () => props.align ?? positionerProps()?.align ?? 'center',
  )

  createEffect(
    () => [requestedSide(), requestedAlign()] as const,
    ([s, a]) => {
      setSide(s)
      setAlign(a)
    },
  )

  const resolvedCollisionPadding = createMemo(() => {
    const pad = props.collisionPadding ?? positionerProps()?.collisionPadding
    if (typeof pad === 'number') {
      return pad
    }
    if (pad && typeof pad === 'object') {
      return pad.top ?? pad.right ?? pad.bottom ?? pad.left ?? 5
    }
    return 5
  })

  useFloatingPosition({
    open: () => true,
    floatingElement: el,
    arrowElement: arrowEl,
    arrowPadding: () => props.arrowPadding ?? positionerProps()?.arrowPadding,
    getReferenceElement: () => {
      const candidate = props.anchor ?? positionerProps()?.anchor
      return isElement(candidate) ? candidate : undefined
    },
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => props.sideOffset ?? positionerProps()?.sideOffset ?? 0,
    shift: () => props.alignOffset ?? positionerProps()?.alignOffset ?? 0,
    overflowPadding: resolvedCollisionPadding,
    positionMethod: () => props.positionMethod ?? positionerProps()?.positionMethod,
    collisionBoundary: () => props.collisionBoundary ?? positionerProps()?.collisionBoundary,
    collisionAvoidance: () => props.collisionAvoidance,
    disableAnchorTracking: () =>
      Boolean(props.disableAnchorTracking ?? positionerProps()?.disableAnchorTracking),
    flip: () => true,
    slide: () => true,
    overlap: () => Boolean(props.sticky ?? positionerProps()?.sticky),
    sameWidth: () => false,
    onArrowPositionChange: setArrowData,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      setSide(parsed.side)
      setAlign(parsed.align)
    },
    onPositionedChange() {},
  })

  const domIndex = createMemo(() => ctx.getToastIndex(toast().id))
  const visibleIndex = createMemo(() => ctx.getToastVisibleIndex(toast().id))

  const arrowStyles = createMemo<JSX.CSSProperties>(() => getFloatingArrowStyles(arrowData()))
  const arrowUncentered = (): boolean => (arrowData()?.centerOffset ?? 0) !== 0
  const setArrowElement = (node: HTMLElement | undefined): void => {
    setArrowEl(node)
  }

  const state = (): ToastPositionerState => ({
    side: side(),
    align: align(),
    anchorHidden: anchorHidden(),
  })

  const renderState: ToastPositionerState = {
    get side() {
      return side()
    },
    get align() {
      return align()
    },
    get anchorHidden() {
      return anchorHidden()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const pos = props.positionMethod ?? positionerProps()?.positionMethod ?? 'absolute'
    const toastIdx = toast().transitionStatus === 'ending' ? domIndex() : visibleIndex()
    const baseStyle: JSX.CSSProperties = {
      position: pos,
      top: '0',
      left: '0',
      [ToastRootCssVars.index]: toastIdx,
    }
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:${pos};top:0;left:0;${ToastRootCssVars.index}:${toastIdx};${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'toast',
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
        (props.render as (p: Record<string, unknown>, s: ToastPositionerState) => JSX.Element)(
          p as Record<string, unknown>,
          renderState,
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
    <ToastPositionerContext
      value={{
        side,
        align,
        arrowUncentered,
        arrowStyles,
        setArrowElement,
      }}
    >
      <Render
        role="presentation"
        data-side={side()}
        data-align={align()}
        data-anchor-hidden={anchorHidden() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </ToastPositionerContext>
  )
}

export namespace ToastPositioner {
  export type State = ToastPositionerState
  export type Props = ToastPositionerProps
}
