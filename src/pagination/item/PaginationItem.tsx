import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'
import { usePaginationRootContext } from '../root/PaginationRootContext'

export interface PaginationItemState extends Record<string, unknown> {
  /**
   * The 1-indexed page number of this item.
   */
  value: number
  /**
   * Whether this item represents the currently active page.
   */
  current: boolean
  /**
   * Whether this item is disabled.
   */
  disabled: boolean
}

export interface PaginationItemProps
  extends NativeButtonProps, Omit<BaseUIComponentProps<'button', PaginationItemState>, 'value'> {
  /**
   * The 1-indexed page number represented by this item.
   */
  value: number
  /**
   * Whether this item should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the item remains focusable when disabled.
   * @default false
   */
  focusableWhenDisabled?: boolean | undefined
}

/**
 * A button that navigates to a specific page number.
 * Renders a `<button>` element.
 */
export function PaginationItem(props: PaginationItemProps): JSX.Element {
  const root = usePaginationRootContext()

  const isCurrent = () => root.value() === props.value
  const isDisabled = () => Boolean(props.disabled) || root.disabled()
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
    // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
    behavior.handleClick(event, (ev) => {
      root.selectPage(
        props.value,
        REASONS.itemPress,
        ev,
        ev.currentTarget instanceof Element ? ev.currentTarget : undefined,
      )
    })
  }

  const state: PaginationItemState = {
    get value() {
      return props.value
    },
    get current() {
      return isCurrent()
    },
    get disabled() {
      return isDisabled()
    },
  }

  const rest = omit(
    props,
    'value',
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
      aria-current={isCurrent() ? 'page' : undefined}
      data-current={isCurrent() ? '' : undefined}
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

export namespace PaginationItem {
  export type State = PaginationItemState
  export type Props = PaginationItemProps
}
