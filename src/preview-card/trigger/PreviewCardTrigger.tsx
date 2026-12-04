import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalPreviewCardRootContext } from '../root/PreviewCardRootContext'
import type { PreviewCardContextValue } from '../root/PreviewCardRootContext'
import type { PreviewCardHandle } from '../store/PreviewCardHandle'
import { CLOSE_DELAY, OPEN_DELAY } from '../utils/constants'
import { createPreviewCardChangeEventDetails } from '../utils/event-details'

export interface PreviewCardTriggerState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open and was opened by this trigger.
   */
  open: boolean
}

export interface PreviewCardTriggerProps<Payload = unknown> extends BaseUIComponentProps<
  'a',
  PreviewCardTriggerState
> {
  /**
   * A handle to associate the trigger with a preview card.
   */
  handle?: PreviewCardHandle<Payload> | undefined
  /**
   * A payload to pass to the preview card when it is opened.
   */
  payload?: Payload | undefined
  /**
   * How long to wait before the preview card opens. Specified in milliseconds.
   * @default 600
   */
  delay?: number | undefined
  /**
   * How long to wait before closing the preview card. Specified in milliseconds.
   * @default 300
   */
  closeDelay?: number | undefined
}

/**
 * A link that opens the preview card.
 * Renders an `<a>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardTrigger<Payload = unknown>(
  props: PreviewCardTriggerProps<Payload>,
): JSX.Element {
  const rootCtx = useOptionalPreviewCardRootContext()

  const resolvedCtx = createMemo<PreviewCardContextValue<Payload> | undefined>(() => {
    if (props.handle) {
      return props.handle.activeRoot()?.context
    }
    return rootCtx as unknown as PreviewCardContextValue<Payload> | undefined
  })

  // oxlint-disable-next-line subf/solid-reactivity -- one-time read during setup; the prop is not expected to change
  if (!props.handle && !rootCtx) {
    throw new Error(
      'Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.',
    )
  }

  const triggerId = createId(() => props.id, 'preview-card-trigger')
  const [triggerEl, setTriggerEl] = createSignal<HTMLElement | undefined>(undefined)

  let lastPointerType: string | undefined
  let windowBlurredWhileActive = false

  const resolvedDelay = createMemo(() => props.delay ?? OPEN_DELAY)
  const resolvedCloseDelay = createMemo(() => props.closeDelay ?? CLOSE_DELAY)

  const isOpenedByThisTrigger = createMemo(() => {
    const ctx = resolvedCtx()
    if (!ctx || !ctx.open()) {
      return false
    }
    const activeId = ctx.activeTriggerId()
    if (activeId !== null) {
      return activeId === triggerId()
    }
    // Single-trigger fallback when opened via defaultOpen / open={true} without triggerId.
    return ctx.triggerElement() === triggerEl() || ctx.triggerElement() === undefined
  })

  // Track window blur while this trigger is activeElement so returning to the window does not
  // unexpectedly reopen a dismissed preview card.
  createEffect(triggerEl, (node) => {
    if (!node) {
      return
    }
    const win = node.ownerDocument.defaultView
    if (!win) {
      return
    }
    const onWindowBlur = () => {
      if (node.ownerDocument.activeElement === node) {
        windowBlurredWhileActive = true
      }
    }
    win.addEventListener('blur', onWindowBlur)
    return () => {
      win.removeEventListener('blur', onWindowBlur)
    }
  })

  // Register trigger with handle or root context.
  // Do NOT track `resolvedCtx()` when using `handle`, otherwise attaching the Root later
  // would trigger a spurious cleanup and close a defaultOpen card.
  createEffect(
    () => ({ id: triggerId(), handle: props.handle }),
    ({ id, handle }) => {
      const entry = {
        id,
        element: triggerEl,
        payload: () => props.payload,
        closeDelay: resolvedCloseDelay,
      }
      if (handle) {
        const unregHandle = handle.registerTrigger(entry)
        return () => {
          unregHandle()
          const currentCtx = untrack(resolvedCtx)
          if (currentCtx && untrack(currentCtx.activeTriggerId) === id) {
            currentCtx.cancelPendingOpen()
            if (untrack(currentCtx.open)) {
              currentCtx.setOpen(false, createPreviewCardChangeEventDetails(REASONS.none))
            }
          }
        }
      }
      const ctx = rootCtx as unknown as PreviewCardContextValue<Payload> | undefined
      if (ctx) {
        return ctx.registerTrigger(entry)
      }
    },
  )

  // Set default triggerElement when mounted inside Root and no triggerElement is set yet.
  createEffect(
    () => ({ el: triggerEl(), ctx: resolvedCtx() }),
    ({ el, ctx }) => {
      if (!el || !ctx) {
        return
      }
      if (!untrack(ctx.triggerElement)) {
        ctx.setTriggerElement(el)
      }
    },
  )

  onCleanup(() => {
    const ctx = untrack(resolvedCtx)
    if (ctx && untrack(ctx.activeTriggerId) === untrack(triggerId)) {
      ctx.cancelPendingOpen()
    }
  })

  function isTouchPointer(): boolean {
    return lastPointerType === 'touch'
  }

  function activateAndOpen(
    reason: typeof REASONS.triggerHover | typeof REASONS.triggerFocus,
    event: MouseEvent | FocusEvent,
  ) {
    const ctx = untrack(resolvedCtx)
    const el = untrack(triggerEl)
    if (!ctx || !el) {
      return
    }
    const id = untrack(triggerId)
    if (untrack(ctx.activeTriggerId) !== id) {
      ctx.capturePreviousTriggerRect()
    }
    ctx.setActiveTriggerId(id)
    ctx.setTriggerElement(el)
    ctx.setPayload(untrack(() => props.payload))
    ctx.setCloseDelay(untrack(resolvedCloseDelay))
    if (reason === REASONS.triggerFocus) {
      ctx.setInlineRectCoords(undefined)
      ctx.setInstantType('focus')
    } else {
      ctx.setInstantType(undefined)
    }
    ctx.setOpen(true, createPreviewCardChangeEventDetails(reason, event as never, el))
  }

  const handlePointerEnter = (event: PointerEvent) => {
    lastPointerType = event.pointerType
  }

  const handlePointerDown = (event: PointerEvent) => {
    lastPointerType = event.pointerType
  }

  const handleMouseEnter = (event: MouseEvent) => {
    if (isTouchPointer()) {
      return
    }
    const ctx = untrack(resolvedCtx)
    if (!ctx) {
      return
    }
    ctx.setIsPointerInTrigger(true)
    ctx.cancelPendingClose()
    ctx.stopSafePolygonTracking()

    if (untrack(isOpenedByThisTrigger)) {
      return
    }

    ctx.setInlineRectCoords({ x: event.clientX, y: event.clientY })

    // If another trigger of the same root is already open (or popup is still mounted during a
    // close transition), open/switch immediately without waiting for delay.
    if (untrack(ctx.open) || untrack(ctx.mounted)) {
      activateAndOpen(REASONS.triggerHover, event)
      return
    }

    const openDelay = untrack(resolvedDelay)
    if (openDelay <= 0) {
      activateAndOpen(REASONS.triggerHover, event)
    } else {
      ctx.scheduleOpen(openDelay, () => {
        if (untrack(triggerEl)?.isConnected) {
          activateAndOpen(REASONS.triggerHover, event)
        }
      })
    }
  }

  const handleMouseMove = (event: MouseEvent) => {
    const ctx = untrack(resolvedCtx)
    if (!ctx) {
      return
    }
    if (!untrack(isOpenedByThisTrigger)) {
      ctx.setInlineRectCoords({ x: event.clientX, y: event.clientY })
    }
  }

  const handleMouseLeave = (event: MouseEvent) => {
    lastPointerType = undefined
    const ctx = untrack(resolvedCtx)
    if (!ctx) {
      return
    }
    ctx.setIsPointerInTrigger(false)
    ctx.cancelPendingOpen()

    if (!untrack(isOpenedByThisTrigger)) {
      return
    }

    const related = event.relatedTarget as Node | null
    if (ctx.isNodeInPopupSubtree(related)) {
      return
    }

    const delayMs = untrack(resolvedCloseDelay)
    const popup = untrack(ctx.popupElement)
    const origin: readonly [number, number] = [event.clientX, event.clientY]

    // Allow diagonal pointer travel from trigger to popup via safe polygon when layout rects exist.
    if (popup) {
      const popupRect = popup.getBoundingClientRect()
      if (popupRect.width > 0 || popupRect.height > 0) {
        ctx.startSafePolygonTracking(origin, delayMs)
        return
      }
    }

    if (delayMs > 0) {
      ctx.scheduleClose(delayMs, () => {
        if (!untrack(ctx.isPointerInPopup) && !untrack(ctx.isPointerInTrigger)) {
          ctx.setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
        }
      })
    } else {
      ctx.setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
    }
  }

  const handleFocus = (event: FocusEvent) => {
    if (windowBlurredWhileActive) {
      windowBlurredWhileActive = false
      return
    }
    const ctx = untrack(resolvedCtx)
    if (!ctx) {
      return
    }
    ctx.cancelPendingClose()

    if (untrack(isOpenedByThisTrigger)) {
      return
    }

    if (untrack(ctx.open)) {
      activateAndOpen(REASONS.triggerFocus, event)
      return
    }

    const openDelay = untrack(resolvedDelay)
    if (openDelay <= 0) {
      activateAndOpen(REASONS.triggerFocus, event)
    } else {
      ctx.scheduleOpen(openDelay, () => {
        if (untrack(triggerEl)?.isConnected) {
          activateAndOpen(REASONS.triggerFocus, event)
        }
      })
    }
  }

  const handleBlur = (event: FocusEvent) => {
    const ctx = untrack(resolvedCtx)
    if (!ctx) {
      return
    }
    ctx.cancelPendingOpen()
    if (!untrack(isOpenedByThisTrigger)) {
      return
    }
    const related = event.relatedTarget as Node | null
    const popup = untrack(ctx.popupElement)
    if (popup && related && containsComposed(popup, related)) {
      return
    }
    const delayMs = untrack(resolvedCloseDelay)
    if (delayMs > 0) {
      ctx.scheduleClose(delayMs, () => {
        ctx.setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerFocus, event))
      })
    } else {
      ctx.setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerFocus, event))
    }
  }

  const state = (): PreviewCardTriggerState => ({
    open: isOpenedByThisTrigger(),
  })

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'handle',
    'payload',
    'delay',
    'closeDelay',
    'id',
    'onPointerEnter',
    'onPointerDown',
    'onMouseEnter',
    'onMouseMove',
    'onMouseLeave',
    'onFocus',
    'onBlur',
  )

  const reactiveState: PreviewCardTriggerState = {
    get open() {
      return isOpenedByThisTrigger()
    },
  }

  const Render = (p: RenderElementProps<'a'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PreviewCardTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <a {...(p as ElementPropsOf<'a'>)} />
  }

  return (
    <Render
      id={triggerId()}
      data-popup-open={isOpenedByThisTrigger() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setTriggerEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onPointerEnter={composeHandlers(props.onPointerEnter, handlePointerEnter)}
      onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
      onMouseEnter={composeHandlers(props.onMouseEnter, handleMouseEnter)}
      onMouseMove={composeHandlers(props.onMouseMove, handleMouseMove)}
      onMouseLeave={composeHandlers(props.onMouseLeave, handleMouseLeave)}
      onFocus={composeHandlers(props.onFocus, handleFocus)}
      onBlur={composeHandlers(props.onBlur, handleBlur)}
    />
  )
}

export namespace PreviewCardTrigger {
  export type State = PreviewCardTriggerState
  export type Props<Payload = unknown> = PreviewCardTriggerProps<Payload>
}
