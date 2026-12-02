import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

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

import { useDialogContext } from '../root/DialogRootContext'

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

export interface DialogTriggerProps
  extends BaseUIComponentProps<'button', DialogTriggerState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that opens the dialog.
 * Renders a `<button>` element.
 */
export function DialogTrigger(props: DialogTriggerProps): JSX.Element {
  const ctx = useDialogContext()
  const disabled = () => Boolean(props.disabled)
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  const state = (): DialogTriggerState => ({
    open: ctx.open(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'class',
    'style',
    'ref',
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

  return (
    <Render
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      aria-haspopup="dialog"
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={ctx.open() ? ctx.popupId() : undefined}
      data-popup-open={ctx.open() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      ref={[props.ref, ctx.setTriggerElement]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (disabled()) {
          return
        }
        ctx.setOpen(
          !ctx.open(),
          createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
        )
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (disabled() || isNativeButton()) {
          return
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          ctx.setOpen(
            !ctx.open(),
            createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
          )
        }
      })}
    />
  )
}

export namespace DialogTrigger {
  export type Props = DialogTriggerProps
  export type State = DialogTriggerState
}
