import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useFloatingPosition } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  CollisionBoundary,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { useListEmpty } from '../utils/parts'

import { ComboboxPositionerContextProvider } from './ComboboxPositionerContext'

export interface ComboboxPositionerState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * Indicates which side the popup is positioned relative to the trigger.
   */
  side: Side
  /**
   * Indicates how the popup is aligned relative to the specified side.
   */
  align: Align
  /**
   * Whether the anchor element is hidden.
   */
  anchorHidden: boolean
  /**
   * Whether the items list is empty.
   */
  empty: boolean
  /**
   * Whether CSS transitions should be disabled.
   */
  instant: 'click' | 'dismiss' | undefined
}

export interface ComboboxPositionerProps extends BaseUIComponentProps<
  'div',
  ComboboxPositionerState
> {
  /**
   * Which side of the anchor element to align the popup against.
   * @default 'bottom'
   */
  side?: Side | undefined
  /**
   * How to align the popup relative to the specified side.
   * @default 'start'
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
   * An element to position the popup against.
   */
  anchor?:
    | ReferenceElement
    | null
    | { current: ReferenceElement | null }
    | (() => ReferenceElement | null | undefined)
    | undefined
  /**
   * Determines which CSS `position` property to use.
   * @default 'absolute'
   */
  positionMethod?: 'absolute' | 'fixed' | undefined
  /**
   * Whether the popup remains mounted in the DOM when closed.
   */
  sticky?: boolean | undefined
  /**
   * Minimum padding between the arrow and the edges of the popup.
   * @default 5
   */
  arrowPadding?: number | undefined
  /**
   * An element or a rectangle that delimits the area that the popup is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: CollisionBoundary | undefined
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

const arrowX = (): number | undefined => undefined
const arrowY = (): number | undefined => undefined
const arrowUncentered = (): boolean => false

/**
 * Positions the popup against the input or anchor element.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxPositioner(props: ComboboxPositionerProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const arrowRef: { current: HTMLElement | undefined } = { current: undefined }

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      if (untrack(ctx.positionerElement) === node) {
        ctx.setPositionerElement(undefined)
      }
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'start')
  const empty = createMemo(() => useListEmpty())

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  const resolveAnchor = (): ReferenceElement | undefined => {
    const anchorProp = props.anchor
    if (typeof anchorProp === 'function') {
      return anchorProp() ?? undefined
    }
    if (anchorProp && typeof anchorProp === 'object' && 'current' in anchorProp) {
      return anchorProp.current ?? undefined
    }
    if (anchorProp) {
      return anchorProp
    }
    return (
      ctx.inputGroupElement() ??
      ctx.chipsElement() ??
      (ctx.inputInsidePopup() ? undefined : ctx.inputElement()) ??
      ctx.triggerElement()
    )
  }

  useFloatingPosition({
    open: ctx.mounted,
    floatingElement: el,
    contentElement: ctx.popupElement,
    getReferenceElement: resolveAnchor,
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => props.sideOffset ?? 0,
    shift: () => props.alignOffset ?? 0,
    overflowPadding: () => props.collisionPadding ?? 5,
    positionMethod: () => props.positionMethod,
    collisionBoundary: () => props.collisionBoundary,
    collisionAvoidance: () => props.collisionAvoidance,
    disableAnchorTracking: () => Boolean(props.disableAnchorTracking),
    sticky: () => Boolean(props.sticky),
    flip: () => true,
    slide: () => true,
    sameWidth: () => false,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      ctx.setSide(parsed.side)
      ctx.setAlign(parsed.align)
    },
    onPositionedChange() {},
  })

  const state = (): ComboboxPositionerState => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    anchorHidden: ctx.anchorHidden(),
    empty: empty(),
    instant: undefined,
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
    'side',
    'align',
    'sideOffset',
    'alignOffset',
    'collisionPadding',
    'anchor',
    'positionMethod',
    'sticky',
    'arrowPadding',
    'class',
    'style',
    'ref',
    'collisionBoundary',
    'disableAnchorTracking',
    'collisionAvoidance',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxPositionerState) => JSX.Element)(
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

  return (
    <ComboboxPositionerContextProvider
      value={{
        side: ctx.side,
        align: ctx.align,
        anchorHidden: ctx.anchorHidden,
        arrowRef,
        setArrowElement: (node) => {
          arrowRef.current = node
        },
        arrowX,
        arrowY,
        arrowUncentered,
      }}
    >
      <Render
        role="presentation"
        hidden={!ctx.mounted()}
        data-open={ctx.open() ? '' : undefined}
        data-closed={!ctx.open() ? '' : undefined}
        data-side={ctx.side()}
        data-align={ctx.align()}
        data-anchor-hidden={ctx.anchorHidden() ? '' : undefined}
        data-empty={empty() ? '' : undefined}
        data-instant={ctx.instantType()}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </ComboboxPositionerContextProvider>
  )
}

export namespace ComboboxPositioner {
  export type State = ComboboxPositionerState
  export type Props = ComboboxPositionerProps
}
