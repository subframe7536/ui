import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'

export interface FileFieldClearState extends Record<string, unknown> {
  /**
   * Whether the clear button is disabled (including when empty, disabled, or read-only).
   */
  disabled: boolean
  /**
   * Whether no files are currently selected.
   */
  empty: boolean
}

export interface FileFieldClearProps
  extends NativeButtonProps, Omit<BaseUIComponentProps<'button', FileFieldClearState>, 'type'> {
  /**
   * Whether the clear button should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that clears all selected files from the file field.
 * Automatically disabled when no files are selected or when the field is disabled or read-only.
 * Renders a `<button>` element.
 */
export function FileFieldClear(props: FileFieldClearProps): JSX.Element {
  const root = useFileFieldRootContext()

  const empty = (): boolean => root.state.empty
  const disabled = (): boolean =>
    Boolean(empty() || root.state.disabled || root.state.readOnly || props.disabled)
  const nativeButton = (): boolean => props.nativeButton ?? true

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? undefined : props.tabindex),
    type: () => 'button',
  })

  const state: FileFieldClearState = {
    get disabled() {
      return disabled()
    },
    get empty() {
      return empty()
    },
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, (e) => {
      root.clearFiles('clear-press', e, e.currentTarget as Element)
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
      data-empty={empty()}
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

export namespace FileFieldClear {
  export type State = FileFieldClearState
  export type Props = FileFieldClearProps
}
