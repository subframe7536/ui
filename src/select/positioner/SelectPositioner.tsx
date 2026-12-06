import type { ReferenceElement } from '@floating-ui/dom'
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useOptionalDirectionContext } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { useFloatingPosition } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  CollisionBoundary,
  CollisionPadding,
  ElementPropsOf,
  IntrinsicElementTag,
  PositionMethod,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useOptionalSelectFilterContext } from '../filter-provider/SelectFilterProviderContext'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectPositionerState extends Record<string, unknown> {
  open: boolean
  side: Side | 'none'
  align: Align
  anchorHidden: boolean
  instant: 'click' | 'dismiss' | undefined
  transitionStatus: TransitionStatus
}

export interface SelectPositionerProps extends BaseUIComponentProps<'div', SelectPositionerState> {
  /**
   * An element to position the popup against.
   */
  anchor?: ReferenceElement | (() => ReferenceElement | undefined) | null | undefined
  /**
   * Determines which CSS `position` property to use.
   * @default 'absolute'
   */
  positionMethod?: PositionMethod | undefined
  /**
   * Which side of the anchor element to align the popup against.
   * @default 'bottom'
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
   * An element or a rectangle that delimits the area that the popup is confined to.
   * @default 'clipping-ancestors'
   */
  collisionBoundary?: CollisionBoundary | undefined
  /**
   * Additional space to maintain from the edge of the collision boundary.
   * @default 5
   */
  collisionPadding?: CollisionPadding | undefined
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
  /**
   * Whether the positioner overlaps the trigger so the selected item's text is aligned with the trigger's value text.
   * Ignored in a filterable select.
   * @default true
   */
  alignItemWithTrigger?: boolean | undefined
}

const SCROLL_EDGE_TOLERANCE_PX = 1
const TRIGGER_COLLISION_THRESHOLD_PX = 20

function clamp(value: number, min: number, max: number): number {
  if (max < min) {
    return min
  }
  return Math.min(Math.max(value, min), max)
}

const TRANSFORM_STYLE_RESETS = [
  ['transform', 'none'],
  ['scale', '1'],
  ['translate', '0 0'],
] as const

type TransformStyleProperty = (typeof TRANSFORM_STYLE_RESETS)[number][0]

function unsetTransformStyles(popupElement: HTMLElement) {
  const { style } = popupElement
  const originalStyles = {} as Record<TransformStyleProperty, string>

  for (const [property, value] of TRANSFORM_STYLE_RESETS) {
    originalStyles[property] = style.getPropertyValue(property)
    style.setProperty(property, value, 'important')
  }

  return () => {
    for (const [property] of TRANSFORM_STYLE_RESETS) {
      const originalValue = originalStyles[property]
      if (originalValue) {
        style.setProperty(property, originalValue)
      } else {
        style.removeProperty(property)
      }
    }
  }
}

function clearAlignStyles(positioner: HTMLElement | undefined, popup: HTMLElement | undefined) {
  if (positioner) {
    positioner.style.transform = ''
    positioner.style.top = '0'
    positioner.style.left = '0'
    positioner.style.bottom = ''
    positioner.style.height = ''
    positioner.style.maxHeight = ''
    positioner.style.marginTop = ''
    positioner.style.marginBottom = ''
  }
  if (popup) {
    popup.style.height = ''
  }
}

/**
 * Positions the select popup against the trigger.
 * Renders a `<div>` element.
 */
export function SelectPositioner(props: SelectPositionerProps): JSX.Element {
  const ctx = useSelectContext()
  const filterCtx = useOptionalSelectFilterContext() ?? null
  const directionCtx = useOptionalDirectionContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const [positioned, setPositioned] = createSignal(false)

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      ctx.setPositionerElement(undefined)
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')
  const alignItemWithTriggerProp = createMemo(
    () => !filterCtx && (props.alignItemWithTrigger ?? true),
  )
  const [controlledAlign, setControlledAlign] = createSignal(untrack(alignItemWithTriggerProp))

  createEffect(
    () => ({ mounted: ctx.mounted(), desired: alignItemWithTriggerProp() }),
    ({ mounted, desired }) => {
      if (!mounted) {
        setControlledAlign(desired)
        clearAlignStyles(untrack(el), untrack(ctx.popupElement))
      }
    },
  )

  const alignItemWithTriggerActive = createMemo(() => ctx.mounted() && controlledAlign())

  createEffect(alignItemWithTriggerActive, (active) => {
    ctx.setAlignItemWithTriggerActive(active)
  })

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

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  useFloatingPosition({
    open: ctx.mounted,
    floatingElement: el,
    contentElement: ctx.popupElement,
    getReferenceElement: () => {
      if (typeof props.anchor === 'function') {
        return props.anchor()
      }
      return props.anchor ?? ctx.triggerElement()
    },
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    positionMethod: () => (alignItemWithTriggerActive() ? 'fixed' : props.positionMethod),
    gutter: () => props.sideOffset ?? 0,
    shift: () => props.alignOffset ?? 0,
    overflowPadding: resolvedCollisionPadding,
    collisionBoundary: () => props.collisionBoundary,
    collisionAvoidance: () => props.collisionAvoidance,
    disableAnchorTracking: () =>
      Boolean(props.disableAnchorTracking) || alignItemWithTriggerActive(),
    sticky: () => Boolean(props.sticky),
    skipTransform: alignItemWithTriggerActive,
    flip: () => true,
    slide: () => true,
    sameWidth: () => false,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      ctx.setSide(parsed.side)
      ctx.setAlign(parsed.align)
    },
    onPositionedChange(nextPositioned) {
      setPositioned(nextPositioned)
    },
  })

  // Align the selected item's text directly over the trigger's value text when alignItemWithTrigger is active.
  createEffect(
    () => {
      const items = ctx.items()
      const selectedItem = items.find((item) => ctx.isValueSelected(item.value)) ?? items[0]
      return {
        open: ctx.open(),
        active: alignItemWithTriggerActive(),
        isPositioned: positioned(),
        positioner: el(),
        popup: ctx.popupElement(),
        trigger: ctx.triggerElement(),
        list: ctx.listElement(),
        valueEl: ctx.valueElement(),
        textElement: selectedItem?.textElement?.() ?? selectedItem?.element(),
        dir: directionCtx?.direction() ?? 'ltr',
      }
    },
    ({
      open,
      active,
      isPositioned,
      positioner,
      popup,
      trigger,
      list,
      valueEl,
      textElement,
      dir,
    }) => {
      if (!open || !active || !isPositioned || !positioner || !popup || !trigger) {
        return
      }
      if (untrack(ctx.transitionStatus) === 'ending') {
        return
      }

      const doc = positioner.ownerDocument
      const win = doc.defaultView ?? window
      const scroller = list ?? popup

      // Temporarily unset any CSS transforms (e.g. data-[starting-style]:scale-95) so measurements are accurate.
      const restoreTransformStyles = unsetTransformStyles(popup)

      try {
        // Clear any residual positioning/size styles and scroll offset before measuring natural geometry.
        positioner.style.transform = 'none'
        positioner.style.top = '0px'
        positioner.style.left = '0px'
        positioner.style.bottom = ''
        positioner.style.height = ''
        positioner.style.maxHeight = ''
        positioner.style.marginTop = ''
        positioner.style.marginBottom = ''
        popup.style.height = ''
        scroller.scrollTop = 0

        const triggerRect = trigger.getBoundingClientRect()
        const positionerRect = positioner.getBoundingClientRect()
        const positionerStyles = win.getComputedStyle(positioner)
        const popupStyles = win.getComputedStyle(popup)

        const borderBottom = Number.parseFloat(popupStyles.borderBottomWidth) || 0
        const marginTop = Number.parseFloat(positionerStyles.marginTop) || 10
        const marginBottom = Number.parseFloat(positionerStyles.marginBottom) || 10
        const minHeight = Number.parseFloat(positionerStyles.minHeight) || 100
        const paddingLeft = 5
        const paddingRight = 5

        const clientHeight = doc.documentElement.clientHeight
        const clientWidth = doc.documentElement.clientWidth
        const viewportHeight = clientHeight > 0 ? clientHeight - marginTop - marginBottom : 0
        const viewportWidth = clientWidth

        let alignedLeft =
          dir === 'rtl' ? triggerRect.right - positionerRect.width : triggerRect.left
        let offsetY = 0
        let textRect: DOMRect | undefined

        if (textElement && valueEl) {
          const valueRect = valueEl.getBoundingClientRect()
          textRect = textElement.getBoundingClientRect()
          alignedLeft =
            positionerRect.left +
            (dir === 'rtl' ? valueRect.right - textRect.right : valueRect.left - textRect.left)
          const valueCenterFromTriggerTop = valueRect.top - triggerRect.top + valueRect.height / 2
          const textCenterFromPositionerTop =
            textRect.top - positionerRect.top + textRect.height / 2
          offsetY = textCenterFromPositionerTop - valueCenterFromTriggerTop
        } else if (textElement) {
          textRect = textElement.getBoundingClientRect()
          const textCenterFromPositionerTop =
            textRect.top - positionerRect.top + textRect.height / 2
          offsetY = textCenterFromPositionerTop - triggerRect.height / 2
        }

        const maxRight = viewportWidth > 0 ? viewportWidth - paddingRight : Number.POSITIVE_INFINITY
        const clampedLeft =
          viewportWidth > 0
            ? clamp(alignedLeft, paddingLeft, maxRight - positionerRect.width)
            : alignedLeft

        if (viewportHeight > 0 && triggerRect.height > 0) {
          const availableSpaceBeneathTrigger =
            viewportHeight - triggerRect.bottom + triggerRect.height
          const idealHeight = availableSpaceBeneathTrigger + offsetY + marginBottom + borderBottom
          let height = Math.min(viewportHeight, idealHeight)
          const maxHeight = viewportHeight - marginTop - marginBottom
          const scrollTop = Math.max(0, idealHeight - height)
          const scrollHeight = scroller.scrollHeight

          positioner.style.left = `${clampedLeft}px`
          positioner.style.height = `${height}px`
          positioner.style.maxHeight = 'none'
          positioner.style.marginTop = `${marginTop}px`
          positioner.style.marginBottom = `${marginBottom}px`
          popup.style.height = '100%'

          const maxScrollTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight)
          const isTopPositioned = scrollTop >= maxScrollTop - SCROLL_EDGE_TOLERANCE_PX

          if (isTopPositioned && positionerRect.height > 0) {
            height = Math.min(viewportHeight, positionerRect.height) - (scrollTop - maxScrollTop)
          }

          const fallbackToAnchor =
            triggerRect.top < TRIGGER_COLLISION_THRESHOLD_PX ||
            triggerRect.bottom > viewportHeight - TRIGGER_COLLISION_THRESHOLD_PX ||
            (scrollHeight > 0 &&
              Math.ceil(height) + SCROLL_EDGE_TOLERANCE_PX < Math.min(scrollHeight, minHeight))

          if (fallbackToAnchor) {
            clearAlignStyles(positioner, popup)
            setControlledAlign(false)
            return
          }

          if (isTopPositioned) {
            const topOffset = Math.max(0, viewportHeight - idealHeight)
            positioner.style.top = positionerRect.height >= maxHeight ? '0px' : `${topOffset}px`
            positioner.style.bottom = ''
            positioner.style.height = `${height}px`
            scroller.scrollTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight)
          } else {
            positioner.style.top = ''
            positioner.style.bottom = '0px'
            scroller.scrollTop = scrollTop
          }
        } else {
          // Fallback for non-layout environments (e.g. jsdom where clientHeight === 0).
          positioner.style.left = `${clampedLeft}px`
          positioner.style.top = `${triggerRect.top - offsetY}px`
        }

        if (textRect && positionerRect.height > 0) {
          const textCenterY = textRect.top + textRect.height / 2
          const clampedY = clamp(
            ((textCenterY - positionerRect.top) / positionerRect.height) * 100,
            0,
            100,
          )
          popup.style.setProperty('--transform-origin', `50% ${clampedY}%`)
        }
      } finally {
        restoreTransformStyles()
      }
    },
  )

  // Close aligned select on window resize, matching Base UI behavior.
  createEffect(
    () => ({ open: ctx.open(), active: alignItemWithTriggerActive(), node: el() }),
    ({ open, active, node }) => {
      if (!open || !active || !node) {
        return
      }
      const win = node.ownerDocument.defaultView ?? window
      return attachEventListener(win, 'resize', (event) => {
        ctx.setOpen(false, createChangeEventDetails(REASONS.windowResize, event))
      })
    },
  )

  const renderedSide = (): Side | 'none' => (alignItemWithTriggerActive() ? 'none' : ctx.side())

  const state = (): SelectPositionerState => ({
    open: ctx.open(),
    side: renderedSide(),
    align: ctx.align(),
    anchorHidden: false,
    instant: ctx.instant(),
    transitionStatus: ctx.transitionStatus(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const alignActive = alignItemWithTriggerActive()
    const position = alignActive ? 'fixed' : (props.positionMethod ?? 'absolute')
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (alignActive) {
      if (typeof userStyle === 'string') {
        return `position:fixed;${userStyle}`
      }
      return {
        position: 'fixed',
        ...userStyle,
      }
    }
    if (typeof userStyle === 'string') {
      return `position:${position};top:0;left:0;${userStyle}`
    }
    return {
      position,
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
    'collisionBoundary',
    'collisionPadding',
    'arrowPadding',
    'sticky',
    'disableAnchorTracking',
    'collisionAvoidance',
    'alignItemWithTrigger',
    'positionMethod',
    'anchor',
    'class',
    'style',
    'ref',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectPositionerState) => JSX.Element)(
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
    <Render
      role="presentation"
      {...ctx.transition.dataAttrs}
      data-side={renderedSide()}
      data-align={ctx.align()}
      data-instant={ctx.instant()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace SelectPositioner {
  export type Props = SelectPositionerProps
  export type State = SelectPositionerState
}
