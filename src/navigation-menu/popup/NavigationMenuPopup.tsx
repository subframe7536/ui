import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isElement, isNode } from '../../internals/overlay/dom'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useNavigationMenuPositionerContext } from '../positioner/NavigationMenuPositionerContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import { NAVIGATION_MENU_TRIGGER_IDENTIFIER } from '../utils/constants'

export interface NavigationMenuPopupState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open.
   */
  open: boolean
  /**
   * The transition status of the popup.
   */
  transitionStatus: TransitionStatus
  /**
   * The side of the anchor the popup is positioned on.
   */
  side: Side
  /**
   * The alignment of the popup relative to the anchor.
   */
  align: Align
  /**
   * Whether the anchor element is hidden.
   */
  anchorHidden: boolean
}

export interface NavigationMenuPopupProps extends BaseUIComponentProps<
  'nav',
  NavigationMenuPopupState
> {}

/**
 * A container for the navigation menu contents.
 * Renders a `<nav>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuPopup(props: NavigationMenuPopupProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const positioning = useNavigationMenuPositionerContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'nav-popup')

  createEffect(el, (node) => {
    root.setPopupElement(node)
    if (!node) {
      return
    }
    const releaseTransition = root.transition.registerElement(node)
    return () => {
      releaseTransition()
      root.setPopupElement(undefined)
    }
  })

  // Escape key & outside-press dismissal.
  createEffect(
    () => ({ isOpen: root.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument

      const releaseKeyDown = attachEventListener(doc, 'keydown', (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) {
          return
        }
        if (!isTopOverlay(root.layerEntry)) {
          return
        }
        const details = createChangeEventDetails(
          REASONS.escapeKey,
          event,
          untrack(root.activeTriggerElement),
        )
        root.setValue(null, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      })

      const outsidePress = createOutsidePressHandlers({
        isEnabled: () => isTopOverlay(root.layerEntry),
        isInside: (target) => {
          if (isInsideOverlayLayer(root.layerEntry, target)) {
            return true
          }
          const rootEl = untrack(root.rootElement)
          if (rootEl && containsComposed(rootEl, target)) {
            return true
          }
          if (root.descendantContains(target)) {
            return true
          }
          if (isElement(target) && target.closest(`[${NAVIGATION_MENU_TRIGGER_IDENTIFIER}]`)) {
            return true
          }
          return false
        },
        onPress: (event) => {
          root.setValue(
            null,
            createChangeEventDetails(
              REASONS.outsidePress,
              event,
              untrack(root.activeTriggerElement),
            ),
          )
        },
      })

      const releasePointerDown = attachEventListener(
        doc,
        'pointerdown',
        outsidePress.pointerdown,
        true,
      )
      const releasePointerMove = attachEventListener(
        doc,
        'pointermove',
        outsidePress.pointermove,
        true,
      )
      const releasePointerUp = attachEventListener(doc, 'pointerup', outsidePress.pointerup, true)
      const releasePointerCancel = attachEventListener(
        doc,
        'pointercancel',
        outsidePress.pointercancel,
        true,
      )

      return () => {
        releaseKeyDown()
        releasePointerDown()
        releasePointerMove()
        releasePointerUp()
        releasePointerCancel()
        outsidePress.dispose()
      }
    },
  )

  const state = (): NavigationMenuPopupState => ({
    open: root.open(),
    transitionStatus: root.transitionStatus(),
    side: positioning.side(),
    align: positioning.align(),
    anchorHidden: positioning.anchorHidden(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string | undefined => {
    const side = positioning.side()
    const isOriginSide = side === 'top' || side === 'left'
    const baseStyle: JSX.CSSProperties = isOriginSide
      ? {
          position: 'absolute',
          [side === 'top' ? 'bottom' : 'top']: '0',
          [side === 'left' ? 'right' : 'left']: '0',
        }
      : {}
    const disableTransition =
      root.transitionStatus() === 'starting' ? { transition: 'none' } : undefined
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const prefix = disableTransition ? 'transition:none;' : ''
      return `${prefix}${userStyle}`
    }
    return {
      ...baseStyle,
      ...disableTransition,
      ...userStyle,
    }
  }

  const rest = omit(props, 'id', 'render', 'class', 'style', 'ref', 'onMouseEnter', 'onMouseLeave')

  const Render = (p: RenderElementProps<'nav'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NavigationMenuPopupState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <nav {...(p as ElementPropsOf<'nav'>)} />
  }

  return (
    <Render
      id={id()}
      tabindex={-1}
      {...root.transition.dataAttrs}
      data-side={positioning.side()}
      data-align={positioning.align()}
      data-anchor-hidden={positioning.anchorHidden() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
      onMouseEnter={composeHandlers(props.onMouseEnter, () => {
        root.cancelHoverClose()
        root.restoreOutsidePointerEvents()
      })}
      onMouseLeave={composeHandlers(props.onMouseLeave, (event) => {
        if (!untrack(root.open)) {
          return
        }
        const related = event.relatedTarget
        const rootEl = untrack(root.rootElement)
        const popupEl = el()
        if (
          isNode(related) &&
          ((popupEl && containsComposed(popupEl, related)) ||
            (rootEl && containsComposed(rootEl, related)) ||
            root.descendantContains(related))
        ) {
          return
        }
        if (untrack(root.openReason) === REASONS.triggerHover) {
          root.scheduleHoverClose(untrack(root.closeDelay), event)
        }
      })}
    />
  )
}

export namespace NavigationMenuPopup {
  export type State = NavigationMenuPopupState
  export type Props = NavigationMenuPopupProps
}
