import type { JSX } from '@solidjs/web'
import { createEffect, omit } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverCloseState extends Record<string, unknown> {}

export interface PopoverCloseProps
  extends BaseUIComponentProps<'button', PopoverCloseState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that closes the popover.
 * Renders a `<button>` element.
 */
export function PopoverClose(props: PopoverCloseProps): JSX.Element {
  const ctx = usePopoverContext()
  const disabled = () => Boolean(props.disabled)
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  createEffect(
    () => true,
    () => ctx.registerClosePart(),
  )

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
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (disabled() || !ctx.open()) {
          return
        }
        ctx.setOpen(
          false,
          ctx.createEventDetails(REASONS.closePress, event, event.currentTarget as Element),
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
            ctx.createEventDetails(REASONS.closePress, event, event.currentTarget as Element),
          )
        }
      })}
    />
  )
}

export namespace PopoverClose {
  export type Props = PopoverCloseProps
  export type State = PopoverCloseState
}
