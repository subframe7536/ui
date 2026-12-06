import type { JSX } from '@solidjs/web'
import { createEffect, createMemo } from 'solid-js'

import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { attachEventListener } from '../../internals/event-listener'
import { containsComposed, getActiveElement } from '../../internals/overlay/dom'
import { useDrawerRootContext } from '../root/DrawerRootContext'
import { getEventTarget, ownerDocument, ownerWindow } from '../utils/swipe-dismiss'
import * as DrawerViewportCssVars from '../viewport/DrawerViewportCssVars'

import { DrawerVirtualKeyboardContextProvider } from './DrawerVirtualKeyboardContext'
import type { DrawerVirtualKeyboardContextValue } from './DrawerVirtualKeyboardContext'

const KEYBOARD_RESIZE_THRESHOLD = 60
const INPUT_TAP_MOVE_THRESHOLD = 10
const KEYBOARD_INPUT_TYPES = new Set([
  'email',
  'number',
  'password',
  'search',
  'tel',
  'text',
  'url',
])

export interface DrawerVirtualKeyboardProviderState {}

export interface DrawerVirtualKeyboardProviderProps {
  children?: JSX.Element
}

function isKeyboardInput(node: EventTarget | null): node is HTMLElement {
  if (!(node instanceof HTMLElement)) {
    return false
  }
  if (node.isContentEditable) {
    return true
  }
  if (node instanceof HTMLTextAreaElement) {
    return !node.disabled && !node.readOnly
  }
  if (node instanceof HTMLInputElement) {
    return !node.disabled && !node.readOnly && KEYBOARD_INPUT_TYPES.has(node.type || 'text')
  }
  return false
}

/**
 * Provides keyboard-aware focus and scroll handling for bottom-sheet drawers with form fields.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerVirtualKeyboardProvider(
  props: DrawerVirtualKeyboardProviderProps,
): JSX.Element {
  const ctx = useDialogContext()
  const drawerCtx = useDrawerRootContext()

  const nestedDrawerOpen = createMemo(() => drawerCtx.nestedChannel.openCount() > 0)

  let pendingKeyboardFocusMoved = false
  let keyboardTouchStart: { x: number; y: number } | null = null
  let focusedKeyboardTarget: HTMLElement | null = null

  function resetTouchTrackingState() {
    pendingKeyboardFocusMoved = false
    keyboardTouchStart = null
  }

  createEffect(
    () => ({
      isMounted: ctx.mounted(),
      isOpen: ctx.open(),
      rootElement: drawerCtx.viewportElement(),
      nestedOpen: nestedDrawerOpen(),
    }),
    ({ isMounted, isOpen, rootElement, nestedOpen }) => {
      if (!isMounted || !isOpen || !rootElement) {
        focusedKeyboardTarget = null
        return
      }

      const doc = ownerDocument(rootElement)
      const win = ownerWindow(rootElement)
      const visualViewport = win.visualViewport

      const setDrawerKeyboardInset = (inset: number) => {
        rootElement.style.setProperty(
          DrawerViewportCssVars.keyboardInset,
          `${Math.max(0, Math.ceil(inset))}px`,
        )
      }

      const updateKeyboardInset = () => {
        if (
          nestedOpen ||
          !focusedKeyboardTarget ||
          !containsComposed(rootElement, focusedKeyboardTarget) ||
          !visualViewport ||
          visualViewport.scale !== 1
        ) {
          setDrawerKeyboardInset(0)
          return
        }

        const overlap = win.innerHeight - (visualViewport.offsetTop + visualViewport.height)
        if (overlap > KEYBOARD_RESIZE_THRESHOLD) {
          setDrawerKeyboardInset(overlap)
        } else {
          setDrawerKeyboardInset(0)
        }
      }

      const handleFocusIn = (event: FocusEvent) => {
        const target = getEventTarget(event)
        if (isKeyboardInput(target) && containsComposed(rootElement, target)) {
          focusedKeyboardTarget = target
          updateKeyboardInset()
        } else {
          focusedKeyboardTarget = null
          setDrawerKeyboardInset(0)
        }
      }

      const handleFocusOut = (event: FocusEvent) => {
        if (
          isKeyboardInput(event.relatedTarget) &&
          containsComposed(rootElement, event.relatedTarget)
        ) {
          focusedKeyboardTarget = event.relatedTarget
          updateKeyboardInset()
          return
        }
        focusedKeyboardTarget = null
        setDrawerKeyboardInset(0)
      }

      const cleanups: Array<() => void> = [
        attachEventListener(doc, 'focusin', handleFocusIn, true),
        attachEventListener(doc, 'focusout', handleFocusOut, true),
      ]

      if (visualViewport) {
        cleanups.push(
          attachEventListener(visualViewport, 'resize', updateKeyboardInset),
          attachEventListener(visualViewport, 'scroll', updateKeyboardInset),
          attachEventListener(win, 'resize', updateKeyboardInset),
        )
      }

      if (nestedOpen) {
        focusedKeyboardTarget = null
        setDrawerKeyboardInset(0)
      } else {
        const active = getActiveElement(doc)
        if (isKeyboardInput(active) && containsComposed(rootElement, active)) {
          focusedKeyboardTarget = active
          updateKeyboardInset()
        }
      }

      return () => {
        for (const fn of cleanups) {
          fn()
        }
        focusedKeyboardTarget = null
        rootElement.style.removeProperty(DrawerViewportCssVars.keyboardInset)
      }
    },
  )

  const contextValue: DrawerVirtualKeyboardContextValue = {
    onTouchStart(event) {
      const touch = event.touches[0]
      if (!touch) {
        return
      }
      pendingKeyboardFocusMoved = false
      keyboardTouchStart = { x: touch.clientX, y: touch.clientY }
    },
    onTouchMove(event) {
      const touch = event.touches[0]
      if (!touch || !keyboardTouchStart || pendingKeyboardFocusMoved) {
        return
      }
      if (
        Math.abs(touch.clientX - keyboardTouchStart.x) > INPUT_TAP_MOVE_THRESHOLD ||
        Math.abs(touch.clientY - keyboardTouchStart.y) > INPUT_TAP_MOVE_THRESHOLD
      ) {
        pendingKeyboardFocusMoved = true
      }
    },
    onTouchEnd() {
      resetTouchTrackingState()
    },
    onTouchCancel: resetTouchTrackingState,
  }

  return (
    <DrawerVirtualKeyboardContextProvider value={contextValue}>
      {props.children}
    </DrawerVirtualKeyboardContextProvider>
  )
}

export namespace DrawerVirtualKeyboardProvider {
  export type State = DrawerVirtualKeyboardProviderState
  export type Props = DrawerVirtualKeyboardProviderProps
}
