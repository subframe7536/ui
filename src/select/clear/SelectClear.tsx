import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createMemo, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'

import { useSelectFilterPart } from '../filter-provider/SelectFilterProviderContext'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectClearState extends Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
}

export interface SelectClearProps
  extends NativeButtonProps, BaseUIComponentProps<'button', SelectClearState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that clears the input text, not the selected value.
 * It's hidden from assistive technology and isn't focusable.
 * Requires the select to be wrapped in `Select.FilterProvider`.
 * Renders a `<button>` element when the input has text.
 *
 * Documentation: [Base UI Select](https://base-ui.com/react/components/select)
 */
export function SelectClear(props: SelectClearProps): JSX.Element {
  const filterCtx = useSelectFilterPart('Clear')
  const ctx = useSelectContext()

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const visible = createMemo(() => filterCtx.query() !== '')
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  // `visible` is deliberately absent from the state: the component renders nothing when it is
  // false, so a `data-visible` attribute would be present on every rendered instance.
  const state = (): SelectClearState => ({
    disabled: disabled(),
  })

  const reactiveState: SelectClearState = {
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'class',
    'style',
    'type',
    'onMouseDown',
    'onClick',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectClearState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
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
        type={isNativeButton() ? (props.type ?? 'button') : undefined}
        role={!isNativeButton() ? 'button' : undefined}
        tabindex={-1}
        aria-hidden="true"
        disabled={isNativeButton() ? disabled() : undefined}
        aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onMouseDown={composeHandlers(props.onMouseDown, (event) => {
          // Avoid stealing focus from the input on pointer interaction.
          event.preventDefault()
        })}
        onClick={composeHandlers(props.onClick, (event) => {
          if (disabled()) {
            return
          }
          const eventDetails = createChangeEventDetails(
            REASONS.clearPress,
            event,
            event.currentTarget as Element,
          )
          filterCtx.onQueryChange('', eventDetails)
          untrack(filterCtx.inputElement)?.focus({ preventScroll: true })
        })}
      />
    </Show>
  )
}

export namespace SelectClear {
  export type Props = SelectClearProps
  export type State = SelectClearState
}
