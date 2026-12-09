import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { usePaginationRootContext } from '../root/PaginationRootContext'

export interface PaginationPreviousState extends Record<string, unknown> {
  /**
   * Whether the previous page trigger is disabled.
   */
  disabled: boolean
}

export interface PaginationPreviousProps
  extends NativeButtonProps, BaseUIComponentProps<'button', PaginationPreviousState> {
  /**
   * Whether the button should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the button remains focusable when disabled.
   * @default false
   */
  focusableWhenDisabled?: boolean | undefined
}

/**
 * A button that navigates to the previous page.
 * Renders a `<button>` element.
 */
export function PaginationPrevious(props: PaginationPreviousProps): JSX.Element {
  const root = usePaginationRootContext()

  const isDisabled = () => Boolean(props.disabled) || root.disabled() || root.value() <= 1
  const focusableWhenDisabled = () => Boolean(props.focusableWhenDisabled)
  const isNativeButton = () => props.nativeButton ?? true

  const behavior = createButtonBehavior({
    disabled: isDisabled,
    focusableWhenDisabled,
    nativeButton: isNativeButton,
    tabIndex: () => props.tabindex,
    type: () => props.type,
  })

  const handleClick = (event: MouseEvent): void => {
    behavior.handleClick(event, (ev) => {
      root.selectPage(
        root.value() - 1,
        REASONS.triggerPress,
        ev,
        ev.currentTarget instanceof Element ? ev.currentTarget : undefined,
      )
    })
  }

  const state: PaginationPreviousState = {
    get disabled() {
      return isDisabled()
    },
  }

  const rest = omit(
    props,
    'nativeButton',
    'disabled',
    'focusableWhenDisabled',
    'type',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <Render
      defaultTag="button"
      state={state}
      type={behavior.type()}
      role={behavior.role()}
      disabled={behavior.disabled()}
      aria-disabled={behavior.ariaDisabled()}
      data-disabled={behavior.dataDisabled()}
      tabindex={behavior.tabIndex()}
      {...rest}
      onClick={(event) => {
        if (isDisabled()) {
          event.preventDefault()
          return
        }
        composeHandlers(props.onClick, handleClick)(event)
      }}
      onKeyDown={(event) => {
        if (isDisabled()) {
          behavior.handleKeyDown(event)
          return
        }
        composeHandlers(props.onKeyDown, behavior.handleKeyDown)(event)
      }}
      onKeyUp={(event) => {
        if (isDisabled()) {
          return
        }
        composeHandlers(props.onKeyUp, behavior.handleKeyUp)(event)
      }}
    />
  )
}

export namespace PaginationPrevious {
  export type State = PaginationPreviousState
  export type Props = PaginationPreviousProps
}
