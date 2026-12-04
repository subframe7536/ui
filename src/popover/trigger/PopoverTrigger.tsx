import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalPopoverContext } from '../root/PopoverRootContext'
import type { PopoverHandle } from '../store/PopoverHandle'
import { OPEN_DELAY } from '../utils/constants'

export interface PopoverTriggerState extends Record<string, unknown> {
  /**
   * Whether the trigger is currently disabled.
   */
  disabled: boolean
  /**
   * Whether the popover is currently open and was opened by this trigger.
   */
  open: boolean
}

export interface PopoverTriggerProps<Payload = unknown>
  extends BaseUIComponentProps<'button', PopoverTriggerState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the component renders a native `<button>` element when replacing it
   * via the `render` prop.
   * Set to `false` if the rendered element is not a button (e.g. `<div>`).
   * @default true
   */
  nativeButton?: boolean | undefined
  /**
   * A handle to associate the trigger with a popover.
   */
  handle?: PopoverHandle<Payload> | undefined
  /**
   * A payload to pass to the popover when it is opened.
   */
  payload?: Payload | undefined
  /**
   * ID of the trigger. In addition to being forwarded to the rendered element,
   * it is also used to specify the active trigger for the popover in controlled mode (with the PopoverRoot `triggerId` prop).
   */
  id?: string | undefined
  /**
   * Whether the popover should also open when the trigger is hovered.
   * @default false
   */
  openOnHover?: boolean | undefined
  /**
   * How long to wait before the popover may be opened on hover. Specified in milliseconds.
   *
   * Requires the `openOnHover` prop.
   * @default 300
   */
  delay?: number | undefined
  /**
   * How long to wait before closing the popover that was opened on hover.
   * Specified in milliseconds.
   *
   * Requires the `openOnHover` prop.
   * @default 0
   */
  closeDelay?: number | undefined
}

/**
 * A button that opens the popover.
 * Renders a `<button>` element.
 */
export function PopoverTrigger<Payload = unknown>(
  props: PopoverTriggerProps<Payload>,
): JSX.Element {
  const rootCtx = useOptionalPopoverContext()
  // oxlint-disable-next-line subf/solid-reactivity -- one-time read during setup; the prop is not expected to change
  if (!rootCtx && !props.handle) {
    throw new Error(
      'Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle.',
    )
  }

  const triggerId = createId(() => props.id, 'popover-trigger')
  const [el, setEl] = createSignal<HTMLElement>()
  const disabled = () => Boolean(props.disabled)
  const openOnHover = () => Boolean(props.openOnHover)
  const delay = () => props.delay ?? OPEN_DELAY
  const closeDelay = () => props.closeDelay ?? 0
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  const resolvedCtx = createMemo(() => {
    const handle = props.handle
    if (handle) {
      return handle.activeRoot()?.context
    }
    return rootCtx
  })

  createEffect(
    () => ({ id: triggerId(), handle: props.handle, ctx: resolvedCtx(), node: el() }),
    ({ id, handle, ctx, node }) => {
      const entry = {
        id,
        element: () => untrack(el),
        payload: () => props.payload,
      }
      const cleanups: Array<() => void> = []
      if (handle) {
        cleanups.push(handle.registerTrigger(entry))
      }
      if (ctx) {
        cleanups.push(ctx.registerTrigger(entry))
        if (node && !untrack(ctx.open) && !untrack(ctx.triggerElement)) {
          ctx.setTriggerElement(node)
        }
      }
      return () => {
        for (const fn of cleanups) {
          fn()
        }
      }
    },
  )

  // Keep payload reactive if this trigger is currently the active trigger.
  createEffect(
    () => ({ payload: props.payload, ctx: resolvedCtx(), id: triggerId() }),
    ({ payload, ctx, id }) => {
      if (!ctx || !untrack(ctx.open)) {
        return
      }
      if (untrack(ctx.activeTriggerId) === id && payload !== undefined) {
        ctx.setPayload(payload)
      }
    },
  )

  const isTriggerOpen = createMemo(() => {
    const ctx = resolvedCtx()
    if (!ctx || !ctx.open()) {
      return false
    }
    const activeId = ctx.activeTriggerId()
    if (activeId !== null) {
      return activeId === triggerId()
    }
    // When opened without a specific triggerId (e.g. defaultOpen), inline triggers reflect open state.
    return !props.handle
  })

  const isPressOpened = createMemo(() => {
    const ctx = resolvedCtx()
    if (!ctx || !isTriggerOpen()) {
      return false
    }
    return ctx.openReason() === REASONS.triggerPress
  })

  const state = (): PopoverTriggerState => ({
    disabled: disabled(),
    open: isTriggerOpen(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'handle',
    'payload',
    'openOnHover',
    'delay',
    'closeDelay',
    'class',
    'style',
    'ref',
    'id',
    'onClick',
    'onKeyDown',
    'onMouseEnter',
    'onMouseLeave',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PopoverTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  function activate(event: MouseEvent | KeyboardEvent) {
    const ctx = resolvedCtx()
    if (!ctx || disabled()) {
      return
    }
    ctx.cancelHoverTimers()
    const currentOpen = untrack(ctx.open)
    const activeId = untrack(ctx.activeTriggerId)
    const id = untrack(triggerId)
    const target = event.currentTarget as HTMLElement

    // If opened by hover on this trigger and stickIfOpen is active, clicking sticks it open as trigger-press.
    if (currentOpen && activeId === id && untrack(ctx.stickIfOpen)) {
      ctx.setStickIfOpen(false)
      ctx.setOpen(true, ctx.createEventDetails(REASONS.triggerPress, event, target))
      return
    }

    if (currentOpen && (activeId === id || (activeId === null && !props.handle))) {
      ctx.setOpen(false, ctx.createEventDetails(REASONS.triggerPress, event, target))
      return
    }

    ctx.setActiveTriggerId(id)
    ctx.setTriggerElement(target)
    ctx.setActiveHoverConfig({ openOnHover: openOnHover(), closeDelay: closeDelay() })
    if (props.payload !== undefined) {
      ctx.setPayload(props.payload)
    }
    ctx.setStickIfOpen(false)
    ctx.setOpen(true, ctx.createEventDetails(REASONS.triggerPress, event, target))
  }

  return (
    <Render
      id={triggerId()}
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      aria-haspopup="dialog"
      aria-expanded={isTriggerOpen() ? 'true' : 'false'}
      aria-controls={isTriggerOpen() ? resolvedCtx()?.popupId() : undefined}
      data-popup-open={isTriggerOpen() ? '' : undefined}
      data-pressed={isPressOpened() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (event.button !== 0) {
          return
        }
        activate(event)
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (disabled() || isNativeButton()) {
          return
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          activate(event)
        }
      })}
      onMouseEnter={composeHandlers(props.onMouseEnter, (event) => {
        const ctx = resolvedCtx()
        if (!ctx || disabled() || !openOnHover()) {
          return
        }
        const id = untrack(triggerId)
        const target = event.currentTarget as HTMLElement
        ctx.cancelHoverClose()
        if (untrack(ctx.open) && untrack(ctx.activeTriggerId) === id) {
          return
        }
        ctx.scheduleHoverOpen(
          id,
          target,
          props.payload,
          { openOnHover: true, closeDelay: closeDelay() },
          delay(),
          event,
        )
      })}
      onMouseLeave={composeHandlers(props.onMouseLeave, (event) => {
        const ctx = resolvedCtx()
        if (!ctx || disabled() || !openOnHover()) {
          return
        }
        const popupEl = untrack(ctx.popupElement)
        const related = event.relatedTarget
        if (popupEl && isNode(related) && containsComposed(popupEl, related)) {
          return
        }
        ctx.scheduleHoverClose(closeDelay(), event, [event.clientX, event.clientY])
      })}
    />
  )
}

export namespace PopoverTrigger {
  export type Props<Payload = unknown> = PopoverTriggerProps<Payload>
  export type State = PopoverTriggerState
}
