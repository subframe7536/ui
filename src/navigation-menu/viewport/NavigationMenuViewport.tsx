import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId, EMPTY_STATE } from '../../internals/utils'
import { useNavigationMenuPositionerContext } from '../positioner/NavigationMenuPositionerContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import {
  FOCUS_GUARD_ATTR,
  VISUALLY_HIDDEN_STYLE,
  getFirstTabbableIn,
  getLastTabbableIn,
  isOutsideFocusEvent,
} from '../utils/focusGuards'

export interface NavigationMenuViewportState extends Record<string, unknown> {}

export interface NavigationMenuViewportProps extends BaseUIComponentProps<
  'div',
  NavigationMenuViewportState
> {}

/**
 * The clipping viewport of the navigation menu's current content.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuViewport(props: NavigationMenuViewportProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const positioning = useNavigationMenuPositionerContext(true)
  const hasPositioner = Boolean(positioning)

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'nav-viewport')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    root.setViewportElement(node)
    return () => {
      root.setViewportElement(undefined)
    }
  })

  createEffect(
    () => root.activeTriggerElement(),
    (triggerEl) => {
      if (triggerEl) {
        root.setPrevTriggerElement(triggerEl)
      }
    },
  )

  const referenceElement = () => root.positionerElement() ?? root.viewportElement()
  const showGuards = () => hasPositioner || root.open()

  const renderGuards = (inner: JSX.Element): JSX.Element => (
    <Show when={showGuards()} fallback={inner}>
      <span
        tabindex={0}
        aria-hidden="true"
        {...{ [FOCUS_GUARD_ATTR]: '' }}
        style={VISUALLY_HIDDEN_STYLE}
        ref={(node) => {
          root.beforeInsideRef.current = node
        }}
        onFocus={(event) => {
          const refEl = untrack(referenceElement)
          if (refEl && isOutsideFocusEvent(event, refEl)) {
            getFirstTabbableIn(refEl)?.focus()
          } else {
            root.beforeOutsideRef.current?.focus()
          }
        }}
      />
      {inner}
      <span
        tabindex={0}
        aria-hidden="true"
        {...{ [FOCUS_GUARD_ATTR]: '' }}
        style={VISUALLY_HIDDEN_STYLE}
        ref={(node) => {
          root.afterInsideRef.current = node
        }}
        onFocus={(event) => {
          const refEl = untrack(referenceElement)
          if (refEl && isOutsideFocusEvent(event, refEl)) {
            getLastTabbableIn(refEl)?.focus()
          } else {
            root.afterOutsideRef.current?.focus()
          }
        }}
      />
    </Show>
  )

  const handleBlur = (event: FocusEvent): void => {
    const relatedTarget = event.relatedTarget
    const currentTarget = event.currentTarget as HTMLElement
    const triggerEl = untrack(root.activeTriggerElement)

    if (
      isNode(relatedTarget) &&
      !containsComposed(currentTarget, relatedTarget) &&
      relatedTarget !== triggerEl
    ) {
      root.setViewportInert(true)
    }
  }

  const handleMouseEnter = (): void => {
    if (!hasPositioner) {
      root.cancelHoverClose()
      root.restoreOutsidePointerEvents()
    }
  }

  const handleMouseLeave = (event: MouseEvent): void => {
    if (hasPositioner || !untrack(root.open)) {
      return
    }
    const related = event.relatedTarget
    const rootEl = untrack(root.rootElement)
    const viewportEl = el()
    if (
      isNode(related) &&
      ((viewportEl && containsComposed(viewportEl, related)) ||
        (rootEl && containsComposed(rootEl, related)) ||
        root.descendantContains(related))
    ) {
      return
    }
    if (untrack(root.openReason) === REASONS.triggerHover) {
      root.scheduleHoverClose(untrack(root.closeDelay), event)
    }
  }

  const rest = omit(
    props,
    'id',
    'render',
    'class',
    'style',
    'ref',
    'children',
    'onBlur',
    'onMouseEnter',
    'onMouseLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (
            p: Record<string, unknown>,
            s: NavigationMenuViewportState,
          ) => JSX.Element
        )(p as Record<string, unknown>, EMPTY_STATE),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  const viewportEl = (
    <Render
      id={id()}
      inert={!hasPositioner && root.viewportInert() ? true : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'div'>['onBlur']}
      onMouseEnter={
        composeHandlers(
          props.onMouseEnter,
          handleMouseEnter,
        ) as ElementPropsOf<'div'>['onMouseEnter']
      }
      onMouseLeave={
        composeHandlers(
          props.onMouseLeave,
          handleMouseLeave,
        ) as ElementPropsOf<'div'>['onMouseLeave']
      }
    >
      {hasPositioner
        ? props.children
        : renderGuards(
            <div
              ref={(node) => {
                root.setViewportTargetElement(node)
              }}
            >
              {props.children}
            </div>,
          )}
    </Render>
  )

  return (
    <>
      <Show when={hasPositioner} fallback={viewportEl}>
        {renderGuards(viewportEl)}
      </Show>
    </>
  )
}

export namespace NavigationMenuViewport {
  export type State = NavigationMenuViewportState
  export type Props = NavigationMenuViewportProps
}
