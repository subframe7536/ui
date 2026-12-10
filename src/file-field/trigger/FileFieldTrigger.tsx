import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'

export interface FileFieldTriggerState extends Record<string, unknown> {
  /**
   * Whether the trigger should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the file field is read-only.
   */
  readOnly: boolean
}

export interface FileFieldTriggerProps
  extends NativeButtonProps, Omit<BaseUIComponentProps<'button', FileFieldTriggerState>, 'type'> {
  /**
   * Whether the trigger should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that opens the native file picker dialog.
 * Renders a `<button>` element.
 */
export function FileFieldTrigger(props: FileFieldTriggerProps): JSX.Element {
  const root = useFileFieldRootContext()

  const disabled = (): boolean => Boolean(root.state.disabled || props.disabled)
  const readOnly = (): boolean => root.state.readOnly
  const nativeButton = (): boolean => props.nativeButton ?? true

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? undefined : props.tabindex),
    type: () => 'button',
  })

  const state: FileFieldTriggerState = {
    get disabled() {
      return disabled()
    },
    get readOnly() {
      return readOnly()
    },
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, () => {
      if (untrack(readOnly)) {
        return
      }
      root.openFilePicker()
    })
  }

  const rest = omit(
    props,
    'disabled',
    'nativeButton',
    'ref',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <Render
      defaultTag="button"
      state={state}
      data-disabled={button.dataDisabled()}
      data-readonly={readOnly()}
      role={button.role()}
      tabindex={button.tabIndex()}
      aria-disabled={button.ariaDisabled()}
      disabled={button.disabled()}
      {...rest}
      type={button.type()}
      ref={props.ref}
      onClick={composeHandlers(props.onClick, handleClick)}
      onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
      onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
    />
  )
}

export namespace FileFieldTrigger {
  export type State = FileFieldTriggerState
  export type Props = FileFieldTriggerProps
}
