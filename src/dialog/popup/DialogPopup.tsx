import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import {
  containFocusInContainer,
  focusContent,
  focusTrigger,
  focusWithoutScrolling,
} from '../../internals/overlay/focus'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/state-attributes'
import type { BaseUIComponentProps } from '../../internals/types'

import { useDialogContext } from '../root/DialogRootContext'

export type FocusTarget =
  | boolean
  | HTMLElement
  | null
  | (() => HTMLElement | null | undefined)
  | undefined

export interface DialogPopupState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
  nested: boolean
  nestedDialogOpen: boolean
}

export interface DialogPopupProps extends BaseUIComponentProps<'div', DialogPopupState> {
  initialFocus?: FocusTarget
  finalFocus?: FocusTarget
}

function resolveTarget(target: FocusTarget): HTMLElement | undefined {
  if (typeof target === 'function') {
    return target() ?? undefined
  }
  if (target instanceof HTMLElement) {
    return target
  }
  return undefined
}

export function DialogPopup(props: DialogPopupProps): JSX.Element {
  const ctx = useDialogContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => props.id,
    (id) => {
      if (id) {
        ctx.setPopupId(id)
      }
    },
  )

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const releaseTransition = ctx.transition.registerElement(node)
    return () => {
      releaseTransition()
      ctx.setPopupElement(undefined)
    }
  })

  let previouslyFocused: HTMLElement | undefined
  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument
      previouslyFocused =
        doc.activeElement instanceof HTMLElement ? doc.activeElement : undefined

      if (props.initialFocus !== false) {
        const custom = resolveTarget(props.initialFocus)
        if (custom) {
          focusWithoutScrolling(custom)
        } else {
          focusContent(node)
        }
      }

      return () => {
        if (props.finalFocus === false) {
          return
        }
        const customFinal = resolveTarget(props.finalFocus)
        if (customFinal) {
          focusWithoutScrolling(customFinal)
          return
        }
        const trigger = untrack(ctx.triggerElement)
        if (trigger && focusTrigger(trigger)) {
          return
        }
        if (previouslyFocused && previouslyFocused.isConnected) {
          focusWithoutScrolling(previouslyFocused)
        }
      }
    },
  )

  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument

      const releaseKeyDown = attachEventListener(doc, 'keydown', (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) {
          return
        }
        if (!isTopOverlay(ctx.layerEntry)) {
          return
        }
        const details = createChangeEventDetails(
          REASONS.escapeKey,
          event,
          untrack(ctx.triggerElement),
        )
        ctx.setOpen(false, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      })

      const outsidePress = createOutsidePressHandlers({
        isEnabled: () => !ctx.disablePointerDismissal() && isTopOverlay(ctx.layerEntry),
        isInside: (target) => isInsideOverlayLayer(ctx.layerEntry, target),
        onPress: (event) => {
          ctx.setOpen(
            false,
            createChangeEventDetails(REASONS.outsidePress, event, untrack(ctx.triggerElement)),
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

  const state = createMemo<DialogPopupState>(() => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
    nested: ctx.nested(),
    nestedDialogOpen: ctx.nestedOpenDialogCount() > 0,
  }))

  const userProps = omit(props, 'initialFocus', 'finalFocus')

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps,
    state,
    internalRef: setEl,
    dataAttrs: {
      get 'data-open'() {
        return ctx.transition.dataAttrs['data-open']
      },
      get 'data-closed'() {
        return ctx.transition.dataAttrs['data-closed']
      },
      get 'data-starting-style'() {
        return ctx.transition.dataAttrs['data-starting-style']
      },
      get 'data-ending-style'() {
        return ctx.transition.dataAttrs['data-ending-style']
      },
      get 'data-nested'() {
        return ctx.nested() ? '' : undefined
      },
      get 'data-nested-dialog-open'() {
        return ctx.nestedOpenDialogCount() > 0 ? '' : undefined
      },
    },
    internalProps: {
      get id() {
        return props.id ?? ctx.popupId()
      },
      get role() {
        return ctx.role()
      },
      get 'aria-modal'() {
        return ctx.modal() === true ? 'true' : undefined
      },
      get 'aria-labelledby'() {
        return ctx.titleId()
      },
      get 'aria-describedby'() {
        return ctx.descriptionId()
      },
      tabIndex: -1,
      get style() {
        const count = ctx.nestedOpenDialogCount()
        return count > 0
          ? ({ '--nested-dialogs': String(count) } as JSX.CSSProperties)
          : undefined
      },
      onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Tab' && ctx.modal() !== false) {
          const node = el()
          if (node) {
            containFocusInContainer(event, node)
          }
        }
      },
    },
  })
}

export namespace DialogPopup {
  export type Props = DialogPopupProps
  export type State = DialogPopupState
}
