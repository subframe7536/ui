import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { usePasswordFieldRootContext } from '../root/PasswordFieldRootContext'

import { PasswordFieldToggleContextProvider } from './PasswordFieldToggleContext'

function isShadowRoot(node: Node | null | undefined): node is ShadowRoot {
  return typeof ShadowRoot !== 'undefined' && node instanceof ShadowRoot
}

export interface PasswordFieldToggleState extends Record<string, unknown> {
  /**
   * Whether the password is currently revealed as plain text.
   */
  revealed: boolean
  /**
   * Whether the toggle should ignore user interaction.
   */
  disabled: boolean
}

export interface PasswordFieldToggleProps
  extends
    NativeButtonProps,
    Omit<BaseUIComponentProps<'button', PasswordFieldToggleState>, 'type'> {
  /**
   * Whether the toggle should ignore user interaction.
   * Use the `disabled` prop on `PasswordField.Root` to disable the input as well.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that toggles the password's visibility.
 * Renders a `<button>` element.
 * Label it with `aria-label` or text outside the indicator, which is hidden from assistive
 * technology.
 * Its pressed state is announced to screen readers, so don't change the label when it's pressed.
 *
 * Documentation: [Base UI Password Field](https://base-ui.com/react/components/password-field)
 */
export function PasswordFieldToggle(props: PasswordFieldToggleProps): JSX.Element {
  const root = usePasswordFieldRootContext()

  const disabled = (): boolean => Boolean(root.state().disabled || props.disabled)
  const revealed = (): boolean => root.state().revealed
  const nativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? undefined : props.tabindex),
    type: () => 'button',
  })

  const state: PasswordFieldToggleState = {
    get revealed() {
      return revealed()
    },
    get disabled() {
      return disabled()
    },
  }

  // A pointer press on the toggle keeps focus (and the caret) on a focused input, so the
  // user can keep typing. Keyboard activation has no `mousedown` and focuses the toggle.
  const handleMouseDown = (event: MouseEvent): void => {
    const input = root.inputRef.current
    if (event.button !== 0 || !input) {
      return
    }

    const rootNode = input.getRootNode()
    const active = isShadowRoot(rootNode)
      ? rootNode.activeElement
      : (input.ownerDocument ?? document).activeElement

    if (active === input) {
      event.preventDefault()
    }
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, (e) => {
      root.requestRevealed(REASONS.none, e, e.currentTarget as Element)
    })
  }

  const rest = omit(
    props,
    'disabled',
    'nativeButton',
    'render',
    'class',
    'style',
    'ref',
    'tabindex',
    'onMouseDown',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <PasswordFieldToggleContextProvider value={disabled}>
      <Render
        defaultTag="button"
        render={props.render}
        state={state}
        aria-pressed={revealed() ? 'true' : 'false'}
        aria-controls={root.inputId()}
        data-revealed={revealed() ? '' : undefined}
        data-disabled={button.dataDisabled()}
        role={button.role()}
        tabindex={button.tabIndex()}
        aria-disabled={button.ariaDisabled()}
        disabled={button.disabled()}
        {...rest}
        type={button.type()}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
        onMouseDown={composeHandlers(props.onMouseDown, handleMouseDown)}
        onClick={composeHandlers(props.onClick, handleClick)}
        onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
        onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
      />
    </PasswordFieldToggleContextProvider>
  )
}

export namespace PasswordFieldToggle {
  export type State = PasswordFieldToggleState
  export type Props = PasswordFieldToggleProps
}
