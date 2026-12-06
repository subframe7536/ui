import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useDialogContext } from '../root/DialogRootContext'

export interface DialogCloseState extends Record<string, unknown> {
  /**
   * Whether the button is currently disabled.
   */
  disabled: boolean
}

export interface DialogCloseProps
  extends BaseUIComponentProps<'button', DialogCloseState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that closes the dialog.
 * Renders a `<button>` element.
 */
export function DialogClose(props: DialogCloseProps): JSX.Element {
  const ctx = useDialogContext()
  const disabled = () => Boolean(props.disabled)
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  const state: DialogCloseState = {
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'class',
    'style',
    'onClick',
    'onKeyDown',
  )

  return (
    <Render
      defaultTag="button"
      render={props.render}
      state={state}
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (disabled() || !ctx.open()) {
          return
        }
        ctx.setOpen(
          false,
          createChangeEventDetails(REASONS.closePress, event, event.currentTarget as Element),
        )
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (disabled() || !ctx.open() || isNativeButton()) {
          return
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          ctx.setOpen(
            false,
            createChangeEventDetails(REASONS.closePress, event, event.currentTarget as Element),
          )
        }
      })}
    />
  )
}

export namespace DialogClose {
  export type Props = DialogCloseProps
  export type State = DialogCloseState
}
