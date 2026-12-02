import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'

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
  const isNativeButton = () => props.nativeButton ?? true

  const state = (): DialogCloseState => ({
    disabled: disabled(),
  })

  const rest = omit(props, 'render', 'nativeButton', 'class', 'style', 'onClick', 'onKeyDown')

  const Render = (p: RenderElementProps<'button'>) =>
    props.render ? (
      untrack(() => props.render!(p as Record<string, unknown>, state()))
    ) : (
      <button {...(p as ElementPropsOf<'button'>)} />
    )

  return (
    <Render
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={isNativeButton() ? undefined : 'button'}
      tabindex={isNativeButton() ? undefined : disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (disabled()) {
          return
        }
        ctx.setOpen(
          false,
          createChangeEventDetails(REASONS.closePress, event, event.currentTarget as Element),
        )
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (disabled() || isNativeButton()) {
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
