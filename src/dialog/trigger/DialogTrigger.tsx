import type { JSX } from '@solidjs/web'
import { createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogTriggerState extends Record<string, unknown> {
  open: boolean
  disabled: boolean
}

export interface DialogTriggerProps
  extends BaseUIComponentProps<'button', DialogTriggerState>,
    NativeButtonProps {
  disabled?: boolean | undefined
}

export function DialogTrigger(props: DialogTriggerProps): JSX.Element {
  const ctx = useDialogContext()
  const disabled = createMemo(() => Boolean(props.disabled))
  const isNativeButton = createMemo(() => (props.nativeButton ?? true) && !props.as)

  const state = createMemo<DialogTriggerState>(() => ({
    open: ctx.open(),
    disabled: disabled(),
  }))

  const userProps = omit(props, 'nativeButton')

  return renderBaseUIElement({
    defaultTag: 'button',
    userProps,
    state,
    internalRef: (el) => {
      ctx.setTriggerElement(el)
    },
    dataAttrs: {
      get 'data-popup-open'() {
        return ctx.open() ? '' : undefined
      },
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
      'aria-haspopup': 'dialog',
      get 'aria-expanded'() {
        return ctx.open() ? 'true' : 'false'
      },
      get 'aria-controls'() {
        return ctx.open() ? ctx.popupId() : undefined
      },
      onClick(event: MouseEvent) {
        if (disabled()) {
          return
        }
        const nextOpen = !ctx.open()
        ctx.setOpen(
          nextOpen,
          createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
        )
      },
      onKeyDown(event: KeyboardEvent) {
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
      },
    },
  })
}

export namespace DialogTrigger {
  export type Props = DialogTriggerProps
  export type State = DialogTriggerState
}
