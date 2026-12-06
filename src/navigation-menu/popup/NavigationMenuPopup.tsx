import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, onCleanup, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { containsComposed, isElement } from '../../internals/overlay/dom'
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
  const direction = useDirection()

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'nav-popup')

  onCleanup(() => {
    if (!isServer) {
      root.setPopupElement(undefined)
    }
  })

  createEffect(root.popupElement, (node) => {
    if (!node) {
      return
    }
    return root.transition.registerElement(node)
  })

  // Escape key & outside-press dismissal.
  createEffect(
    () => ({ isOpen: root.open(), node: root.popupElement() }),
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
          const triggerEl = untrack(root.activeTriggerElement)
          if (triggerEl && containsComposed(triggerEl, target)) {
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
    const side: string = positioning.side()
    // Ensure popup size transitions correctly when anchored to `bottom` (side=top) or `right` (side=left).
    const isPhysicalLeft =
      side === 'left' || side === (direction() === 'rtl' ? 'inline-end' : 'inline-start')
    const isOriginSide = side === 'top' || isPhysicalLeft
    const baseStyle: JSX.CSSProperties = isOriginSide
      ? {
          position: 'absolute',
          [side === 'top' ? 'bottom' : 'top']: '0',
          [isPhysicalLeft ? 'right' : 'left']: '0',
        }
      : {}
    const disableTransition =
      root.transitionStatus() === 'starting' ? { transition: 'none' } : undefined
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const originPrefix = isOriginSide
        ? `position:absolute;${side === 'top' ? 'bottom' : 'top'}:0;${isPhysicalLeft ? 'right' : 'left'}:0;`
        : ''
      const transitionPrefix = disableTransition ? 'transition:none;' : ''
      return `${originPrefix}${transitionPrefix}${userStyle}`
    }
    return {
      ...baseStyle,
      ...disableTransition,
      ...userStyle,
    }
  }

  const rest = omit(props, 'id', 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'nav'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuPopupState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof renderProp === 'string') {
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
      ref={[props.ref, (node) => root.setPopupElement(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace NavigationMenuPopup {
  export type State = NavigationMenuPopupState
  export type Props = NavigationMenuPopupProps
}
