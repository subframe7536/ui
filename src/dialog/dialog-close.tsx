import type { JSX } from '@solidjs/web'
import { createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../shared/element'
import { createChangeEventDetails } from '../shared/event-details'
import { REASONS } from '../shared/reasons'
import type { BaseUIComponentProps, NativeButtonProps } from '../shared/types'

import { useDialogContext } from './dialog-context'

export interface DialogCloseState extends Record<string, unknown> {
  disabled: boolean
}

export interface DialogCloseProps
  extends BaseUIComponentProps<'button', DialogCloseState>,
    NativeButtonProps {
  disabled?: boolean | undefined
}

export function DialogClose(props: DialogCloseProps): JSX.Element {
  const ctx = useDialogContext()
  const disabled = createMemo(() => Boolean(props.disabled))
  const isNativeButton = createMemo(() => (props.nativeButton ?? true) && !props.as)

  const state = createMemo<DialogCloseState>(() => ({
    disabled: disabled(),
  }))

  const userProps = omit(props, 'nativeButton')

  return renderBaseUIElement({
    defaultTag: 'button',
    userProps,
    state,
    dataAttrs: {
      get 'data-disabled'() {
        return disabled() ? '' : undefined
      },
    },
    internalProps: {
      get type() {
        return isNativeButton() ? (props.type ?? 'button') : undefined
      },
      get role() {
        return isNativeButton() ? undefined : 'button'
      },
      get tabIndex() {
        if (isNativeButton()) {
          return undefined
        }
        return disabled() ? undefined : 0
      },
      get disabled() {
        return isNativeButton() ? disabled() : undefined
      },
      get 'aria-disabled'() {
        return !isNativeButton() && disabled() ? 'true' : undefined
      },
      onClick(event: MouseEvent) {
        if (disabled()) {
          return
        }
        ctx.setOpen(
          false,
          createChangeEventDetails(REASONS.closePress, event, event.currentTarget as Element),
        )
      },
      onKeyDown(event: KeyboardEvent) {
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
      },
    },
  })
}
