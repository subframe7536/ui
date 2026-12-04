import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalDialogContext } from '../root/DialogRootContext'
import type { DialogHandle } from '../store/DialogHandle'

export interface DialogTriggerState extends Record<string, unknown> {
  /**
   * Whether the dialog is currently open.
   */
  open: boolean
  /**
   * Whether the trigger is currently disabled.
   */
  disabled: boolean
}

export interface DialogTriggerProps<Payload = unknown>
  extends BaseUIComponentProps<'button', DialogTriggerState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A handle to associate the trigger with a detached `Dialog.Root`.
   */
  handle?: DialogHandle<Payload> | undefined
  /**
   * A payload to pass to the dialog when this trigger opens it.
   */
  payload?: Payload | undefined
}

/**
 * A button that opens the dialog.
 * Renders a `<button>` element.
 */
export function DialogTrigger<Payload = unknown>(props: DialogTriggerProps<Payload>): JSX.Element {
  const rootCtx = useOptionalDialogContext()
  // oxlint-disable-next-line subf/solid-reactivity -- one-time read during setup; the prop is not expected to change
  if (!rootCtx && !props.handle) {
    throw new Error(
      'Base UI: <Dialog.Trigger> must be used within <Dialog.Root> or provided with a handle.',
    )
  }

  const triggerId = createId(() => props.id, 'dialog-trigger')
  const [el, setEl] = createSignal<HTMLElement>()
  const disabled = () => Boolean(props.disabled)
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
        element: () => el(),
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

  const state = (): DialogTriggerState => ({
    open: isTriggerOpen(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'handle',
    'payload',
    'class',
    'style',
    'ref',
    'id',
    'onClick',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DialogTriggerState) => JSX.Element)(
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
    const currentOpen = untrack(ctx.open)
    const activeId = untrack(ctx.activeTriggerId)
    const id = untrack(triggerId)
    const target = event.currentTarget as HTMLElement

    if (currentOpen && activeId === id) {
      ctx.setOpen(false, createChangeEventDetails(REASONS.triggerPress, event, target))
      return
    }

    ctx.setActiveTriggerId(id)
    ctx.setTriggerElement(target)
    if (props.payload !== undefined) {
      ctx.setPayload(props.payload)
    }
    ctx.setOpen(
      !currentOpen || activeId !== id,
      createChangeEventDetails(REASONS.triggerPress, event, target),
    )
  }

  return (
    <Render
      id={props.id}
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      aria-haspopup="dialog"
      aria-expanded={isTriggerOpen() ? 'true' : 'false'}
      aria-controls={isTriggerOpen() ? resolvedCtx()?.popupId() : undefined}
      data-popup-open={isTriggerOpen() ? '' : undefined}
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
    />
  )
}

export namespace DialogTrigger {
  export type Props<Payload = unknown> = DialogTriggerProps<Payload>
  export type State = DialogTriggerState
}
