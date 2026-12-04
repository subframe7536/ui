import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useMenuRootContext } from '../../menu/root/MenuRootContext'
import type { MenuRootChangeEventDetails } from '../../menu/root/MenuRootContext'
import { findRootOwnerId } from '../../menu/utils/findRootOwnerId'
import { useContextMenuRootContext } from '../root/ContextMenuRootContext'

const LONG_PRESS_DELAY = 500

export interface ContextMenuTriggerState extends Record<string, unknown> {
  /**
   * Whether the context menu is currently open.
   */
  open: boolean
}

export interface ContextMenuTriggerProps extends BaseUIComponentProps<
  'div',
  ContextMenuTriggerState
> {}

/**
 * An area that opens the menu on right click or long press.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Context Menu](https://base-ui.com/react/components/context-menu)
 */
export function ContextMenuTrigger(props: ContextMenuTriggerProps): JSX.Element {
  const ctxMenu = useContextMenuRootContext()
  const menuCtx = useMenuRootContext()
  const [el, setEl] = createSignal<HTMLElement>()

  let touchPosition: { x: number; y: number } | null = null
  let longPressTimer: ReturnType<typeof setTimeout> | undefined
  let allowMouseUpTimer: ReturnType<typeof setTimeout> | undefined
  let allowMouseUp = false
  let mouseUpAbortController: AbortController | null = null

  function clearLongPressTimer() {
    if (longPressTimer !== undefined) {
      clearTimeout(longPressTimer)
      longPressTimer = undefined
    }
  }

  function clearAllowMouseUpTimer() {
    if (allowMouseUpTimer !== undefined) {
      clearTimeout(allowMouseUpTimer)
      allowMouseUpTimer = undefined
    }
  }

  onCleanup(() => {
    clearLongPressTimer()
    clearAllowMouseUpTimer()
    mouseUpAbortController?.abort()
  })

  function makeDetails(
    reason: MenuRootChangeEventDetails['reason'],
    event: Event,
  ): MenuRootChangeEventDetails {
    const base = createChangeEventDetails(reason, event)
    return {
      ...base,
      cancel: base.cancel,
      allowPropagation: base.allowPropagation,
      get isCanceled() {
        return base.isCanceled
      },
      get isPropagationAllowed() {
        return base.isPropagationAllowed
      },
      preventUnmountOnClose() {},
    } as unknown as MenuRootChangeEventDetails
  }

  function handleLongPress(x: number, y: number, event: MouseEvent | TouchEvent) {
    const isTouchEvent = event.type.startsWith('touch')
    const size = isTouchEvent ? 10 : 0
    ctxMenu.initialCursorPoint.current = { x, y }
    ctxMenu.setAnchor({
      getBoundingClientRect() {
        return {
          x,
          y,
          top: y,
          left: x,
          right: x + size,
          bottom: y + size,
          width: size,
          height: size,
          toJSON() {
            return this
          },
        } as DOMRect
      },
    })

    allowMouseUp = false
    ctxMenu.actionsRef.current?.setOpen(true, makeDetails(REASONS.triggerPress, event))

    clearAllowMouseUpTimer()
    allowMouseUpTimer = setTimeout(() => {
      allowMouseUpTimer = undefined
      allowMouseUp = true
    }, LONG_PRESS_DELAY)
  }

  function handleContextMenu(event: MouseEvent) {
    if (untrack(menuCtx.disabled)) {
      return
    }
    ctxMenu.allowMouseUpTrigger.current = true
    event.preventDefault()
    event.stopPropagation()
    handleLongPress(event.clientX, event.clientY, event)

    mouseUpAbortController?.abort()
    const controller = new AbortController()
    mouseUpAbortController = controller

    document.addEventListener(
      'mouseup',
      (mouseEvent) => {
        ctxMenu.allowMouseUpTrigger.current = false
        if (!allowMouseUp) {
          return
        }
        clearAllowMouseUpTimer()
        allowMouseUp = false

        const target = mouseEvent.target as Node | null
        if (
          ctxMenu.positionerRef.current &&
          target &&
          containsComposed(ctxMenu.positionerRef.current, target)
        ) {
          return
        }
        const rootId = untrack(ctxMenu.rootId)
        if (rootId && target && findRootOwnerId(target) === rootId) {
          return
        }

        ctxMenu.actionsRef.current?.setOpen(false, makeDetails(REASONS.cancelOpen, mouseEvent))
      },
      { once: true, signal: controller.signal },
    )
  }

  function cancelLongPress() {
    clearLongPressTimer()
    touchPosition = null
  }

  function handleTouchStart(event: TouchEvent) {
    if (untrack(menuCtx.disabled)) {
      cancelLongPress()
      return
    }
    ctxMenu.allowMouseUpTrigger.current = false
    if (event.touches.length !== 1) {
      cancelLongPress()
      return
    }
    event.stopPropagation()
    const touch = event.touches[0]
    if (!touch) {
      return
    }
    touchPosition = { x: touch.clientX, y: touch.clientY }
    clearLongPressTimer()
    longPressTimer = setTimeout(() => {
      longPressTimer = undefined
      if (touchPosition) {
        handleLongPress(touchPosition.x, touchPosition.y, event)
      }
    }, LONG_PRESS_DELAY)
  }

  function handleTouchMove(event: TouchEvent) {
    if (event.touches.length !== 1) {
      cancelLongPress()
      return
    }
    if (longPressTimer !== undefined && touchPosition) {
      const touch = event.touches[0]
      if (!touch) {
        return
      }
      const deltaX = Math.abs(touch.clientX - touchPosition.x)
      const deltaY = Math.abs(touch.clientY - touchPosition.y)
      if (deltaX > 10 || deltaY > 10) {
        cancelLongPress()
      }
    }
  }

  createEffect(menuCtx.disabled, (isDisabled) => {
    if (isDisabled) {
      return
    }
    return attachEventListener(document, 'contextmenu', (event: MouseEvent) => {
      const target = event.target as Node | null
      const trigEl = untrack(el)
      if (
        (trigEl && target && containsComposed(trigEl, target)) ||
        (ctxMenu.backdropRef.current &&
          target &&
          containsComposed(ctxMenu.backdropRef.current, target))
      ) {
        event.preventDefault()
      }
    })
  })

  const state = (): ContextMenuTriggerState => ({
    open: menuCtx.open(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `-webkit-touch-callout:none;${userStyle}`
    }
    return {
      '-webkit-touch-callout': 'none',
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'onContextMenu',
    'onTouchStart',
    'onTouchMove',
    'onTouchEnd',
    'onTouchCancel',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ContextMenuTriggerState) => JSX.Element)(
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
      data-popup-open={menuCtx.open() ? '' : undefined}
      data-pressed={menuCtx.open() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
      onContextMenu={composeHandlers(props.onContextMenu, handleContextMenu)}
      onTouchStart={composeHandlers(props.onTouchStart, handleTouchStart)}
      onTouchMove={composeHandlers(props.onTouchMove, handleTouchMove)}
      onTouchEnd={composeHandlers(props.onTouchEnd, cancelLongPress)}
      onTouchCancel={composeHandlers(props.onTouchCancel, cancelLongPress)}
    />
  )
}

export namespace ContextMenuTrigger {
  export type State = ContextMenuTriggerState
  export type Props = ContextMenuTriggerProps
}
