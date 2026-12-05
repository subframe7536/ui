import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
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
import { useOptionalMenuFilterContext } from '../filter-root/MenuFilterContext'
import { useMenuPositionerContext } from '../positioner/MenuPositionerContext'
import { useMenuRootContext } from '../root/MenuRootContext'
import type { MenuInstantType } from '../root/MenuRootContext'

export type MenuFinalFocusInteractionType = 'mouse' | 'touch' | 'pen' | 'keyboard' | ''

export interface MenuPopupState extends Record<string, unknown> {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the menu is currently open.
   */
  open: boolean
  /**
   * Whether the component is nested.
   */
  nested: boolean
  /**
   * Whether transitions should be skipped.
   */
  instant: MenuInstantType
}

export interface MenuPopupProps extends BaseUIComponentProps<'div', MenuPopupState> {
  /**
   * Determines the element to focus when the menu is closed.
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (trigger or previously focused element).
   * - `HTMLElement` or `() => HTMLElement | null | undefined`: Move focus to the specified element.
   * - `function`: Called with the interaction type; return an element to focus, `true` for default, or `false`/`undefined` for none.
   */
  finalFocus?:
    | boolean
    | HTMLElement
    | (() => HTMLElement | null | undefined)
    | ((closeType: MenuFinalFocusInteractionType) => boolean | HTMLElement | null | void)
    | undefined
}

/**
 * A container for the menu items.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuPopup(props: MenuPopupProps): JSX.Element {
  const ctx = useMenuRootContext()
  const positioner = useMenuPositionerContext()
  const filterCtx = useOptionalMenuFilterContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const resolvedId = createId(() => props.id, 'menu-popup')

  createEffect(resolvedId, (id) => {
    ctx.setPopupId(id)
  })

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const unregister = ctx.transition.registerElement(node)
    return () => {
      unregister()
      ctx.setPopupElement(undefined)
    }
  })

  // Focus popup (or filter input) on open, and restore focus on close
  let wasOpen = false
  const restoreFinalFocus = (): void => {
    wasOpen = false
    const finalFocus = props.finalFocus
    if (finalFocus === false) {
      return
    }
    const reason = untrack(ctx.openReason)
    const closeType: MenuFinalFocusInteractionType =
      reason === REASONS.escapeKey || reason === REASONS.listNavigation
        ? 'keyboard'
        : reason === REASONS.outsidePress || reason === REASONS.itemPress
          ? 'mouse'
          : ''

    let target: HTMLElement | null | undefined
    if (finalFocus instanceof HTMLElement) {
      target = finalFocus
    } else if (typeof finalFocus === 'function') {
      const result = (
        finalFocus as (t: MenuFinalFocusInteractionType) => boolean | HTMLElement | null | void
      )(closeType)
      if (result === false || result === null) {
        return
      }
      if (result instanceof HTMLElement) {
        target = result
      } else {
        target = untrack(ctx.triggerElement)
      }
    } else {
      // Default: return focus to trigger when closed via Escape or item press
      if (
        reason !== REASONS.outsidePress &&
        reason !== REASONS.focusOut &&
        reason !== REASONS.siblingOpen &&
        (untrack(ctx.parent).type !== 'menubar' ||
          (reason !== undefined && reason !== REASONS.none))
      ) {
        target = untrack(ctx.triggerElement)
      }
    }
    if (target && document.contains(target)) {
      target.focus({ preventScroll: true })
    }
  }

  createEffect(
    () => ({ isOpen: ctx.open(), mounted: ctx.mounted(), node: el() }),
    ({ isOpen, mounted, node }) => {
      if (isOpen && mounted && !wasOpen && node) {
        wasOpen = true
        const focusTarget =
          (filterCtx ? untrack(filterCtx.focusOwnerElement) : undefined) ??
          untrack(ctx.listElement) ??
          node
        if (focusTarget && document.contains(focusTarget)) {
          focusTarget.focus({ preventScroll: true })
        }
      } else if (!isOpen && wasOpen) {
        restoreFinalFocus()
      }
    },
  )

  onCleanup(() => {
    if (wasOpen && !untrack(ctx.open)) {
      restoreFinalFocus()
    }
  })

  const hasList = createMemo(() => Boolean(ctx.listElement()))

  const role = createMemo(() => {
    if (filterCtx) {
      return 'dialog'
    }
    return hasList() ? 'presentation' : 'menu'
  })

  const ariaLabelledBy = createMemo(() => {
    if (props['aria-labelledby'] !== undefined) {
      return props['aria-labelledby']
    }
    if (props['aria-label'] !== undefined) {
      return undefined
    }
    return ctx.activeTriggerId() ?? ctx.triggerElement()?.id ?? undefined
  })

  function handlePointerEnter() {
    ctx.cancelHoverClose()
  }

  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType === 'touch') {
      return
    }
    const hoverConfig = untrack(ctx.activeHoverConfig)
    if (hoverConfig.openOnHover && untrack(ctx.open)) {
      ctx.scheduleHoverClose(hoverConfig.closeDelay, event)
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    const node = untrack(el)
    if (node && event.target instanceof Node && !node.contains(event.target)) {
      return
    }
    if (filterCtx && event.target === untrack(filterCtx.focusOwnerElement)) {
      return
    }
    ctx.handlePopupKeyDown(event)
  }

  const state = (): MenuPopupState => ({
    transitionStatus: ctx.transitionStatus(),
    side: positioner.side(),
    align: positioner.align(),
    open: ctx.open(),
    nested: ctx.nested(),
    instant: ctx.instantType(),
  })

  const rest = omit(
    props,
    'render',
    'id',
    'finalFocus',
    'class',
    'style',
    'ref',
    'onKeyDown',
    'onPointerEnter',
    'onPointerLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuPopupState) => JSX.Element)(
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
      id={resolvedId()}
      role={role()}
      tabindex={-1}
      aria-orientation={
        role() === 'menu' && ctx.orientation() === 'horizontal' ? 'horizontal' : undefined
      }
      aria-labelledby={role() === 'menu' ? ariaLabelledBy() : props['aria-labelledby']}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-nested={ctx.nested() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...ctx.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
      onPointerEnter={composeHandlers(props.onPointerEnter, handlePointerEnter)}
      onPointerLeave={composeHandlers(props.onPointerLeave, handlePointerLeave)}
    />
  )
}

export namespace MenuPopup {
  export type Props = MenuPopupProps
  export type State = MenuPopupState
}
