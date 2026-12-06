import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuRootContext } from '../../menu/root/MenuRootContext'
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

  function handleLongPress(x: number, y: number, event: MouseEvent | TouchEvent) {
    const isTouchEvent = event.type.startsWith('touch')
    const size = isTouchEvent ? 10 : 0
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
    menuCtx.setOpen(true, REASONS.triggerPress, event)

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
    event.preventDefault()
    event.stopPropagation()
    handleLongPress(event.clientX, event.clientY, event)

    mouseUpAbortController?.abort()
    const controller = new AbortController()
    mouseUpAbortController = controller

    document.addEventListener(
      'mouseup',
      (mouseEvent) => {
        if (!allowMouseUp) {
          return
        }
        clearAllowMouseUpTimer()
        allowMouseUp = false

        const target = mouseEvent.target as Node | null
        const posEl = untrack(menuCtx.positionerElement)
        if (posEl && target && containsComposed(posEl, target)) {
          return
        }
        const rootId = untrack(ctxMenu.rootId)
        if (rootId && target && findRootOwnerId(target) === rootId) {
          return
        }

        menuCtx.setOpen(false, REASONS.cancelOpen, mouseEvent)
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

  const state: ContextMenuTriggerState = {
    get open() {
      return menuCtx.open()
    },
  }

  const rest = omit(
    props,
    'ref',
    'onContextMenu',
    'onTouchStart',
    'onTouchMove',
    'onTouchEnd',
    'onTouchCancel',
  )

  return (
    <Render
      defaultTag="div"
      state={state}
      data-popup-open={menuCtx.open() ? '' : undefined}
      data-pressed={menuCtx.open() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      baseStyle={{ '-webkit-touch-callout': 'none' }}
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
