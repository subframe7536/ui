import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useFileFieldItemContext } from '../item/FileFieldItemContext'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'

export interface FileFieldItemDeleteState extends Record<string, unknown> {
  /**
   * Whether the delete button should ignore user interaction.
   */
  disabled: boolean
}

export interface FileFieldItemDeleteProps
  extends
    NativeButtonProps,
    Omit<BaseUIComponentProps<'button', FileFieldItemDeleteState>, 'type'> {
  /**
   * Whether the delete button should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that removes the file represented by the parent `FileField.Item` from the selection.
 * Renders a `<button>` element.
 */
export function FileFieldItemDelete(props: FileFieldItemDeleteProps): JSX.Element {
  const root = useFileFieldRootContext()
  const item = useFileFieldItemContext()

  const disabled = (): boolean =>
    Boolean(root.state.disabled || root.state.readOnly || props.disabled)
  const nativeButton = (): boolean => props.nativeButton ?? true

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? undefined : props.tabindex),
    type: () => 'button',
  })

  const state: FileFieldItemDeleteState = {
    get disabled() {
      return disabled()
    },
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, (e) => {
      item.remove(e, e.currentTarget as Element)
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

export namespace FileFieldItemDelete {
  export type State = FileFieldItemDeleteState
  export type Props = FileFieldItemDeleteProps
}
