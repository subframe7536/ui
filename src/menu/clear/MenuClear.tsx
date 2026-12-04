import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useMenuFilterPart } from '../filter-root/MenuFilterContext'
import { useMenuRootContext } from '../root/MenuRootContext'

export interface MenuClearState extends Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
}

export interface MenuClearProps extends BaseUIComponentProps<'button', MenuClearState> {
  /**
   * Whether the component renders a native `<button>` element when replacing it
   * via the `render` prop.
   * @default true
   */
  nativeButton?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that clears the input text.
 * Requires the menu to be wrapped in `Menu.FilterProvider`.
 * Renders a `<button>` element when the input has text.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuClear(props: MenuClearProps): JSX.Element {
  const filterCtx = useMenuFilterPart('Clear')
  const ctx = useMenuRootContext()

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const nativeButton = createMemo(() => props.nativeButton ?? true)
  const visible = createMemo(() => filterCtx.query() !== '')

  const button = createButtonBehavior({
    disabled,
    nativeButton,
  })

  function handleActivate(event: MouseEvent) {
    if (untrack(disabled)) {
      return
    }
    filterCtx.setQuery('', createChangeEventDetails(REASONS.clearPress, event))
    untrack(filterCtx.focusOwnerElement)?.focus({ preventScroll: true })
  }

  function handleMouseDown(event: MouseEvent) {
    event.preventDefault()
  }

  const state = (): MenuClearState => ({
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'class',
    'style',
    'onClick',
    'onKeyDown',
    'onKeyUp',
    'onMouseDown',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuClearState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <Show when={visible()}>
      <Render
        type={nativeButton() ? (props.type ?? 'button') : undefined}
        role={button.role()}
        tabindex={-1}
        aria-hidden="true"
        disabled={button.disabled()}
        aria-disabled={button.ariaDisabled()}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onMouseDown={composeHandlers(props.onMouseDown, handleMouseDown)}
        onClick={(event: MouseEvent) => {
          if (untrack(disabled)) {
            event.preventDefault()
            event.stopPropagation()
            return
          }
          composeHandlers(props.onClick, (e: MouseEvent) => {
            button.handleClick(e, handleActivate)
          })(event as MouseEvent & { currentTarget: HTMLButtonElement; target: Element })
        }}
        onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
        onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
      />
    </Show>
  )
}

export namespace MenuClear {
  export type State = MenuClearState
  export type Props = MenuClearProps
}
