import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, Show, untrack } from 'solid-js'

import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { usePasswordFieldRootContext } from '../root/PasswordFieldRootContext'
import { useOptionalPasswordFieldToggleContext } from '../toggle/PasswordFieldToggleContext'

export interface PasswordFieldToggleIndicatorState extends Record<string, unknown> {
  /**
   * Whether the password is currently revealed as plain text.
   */
  revealed: boolean
  /**
   * Whether the toggle should ignore user interaction.
   */
  disabled: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PasswordFieldToggleIndicatorProps extends BaseUIComponentProps<
  'span',
  PasswordFieldToggleIndicatorState
> {
  /**
   * The password state the indicator renders in.
   * Use `'on'` for the icon shown while the password is revealed (the toggle is pressed), and
   * `'off'` for the icon shown while it is hidden.
   * When omitted, the indicator always renders.
   */
  match?: 'on' | 'off' | undefined
}

/**
 * Indicates whether the password is revealed or hidden.
 * Renders a `<span>` element that is hidden from assistive technology.
 *
 * Documentation: [Base UI Password Field](https://base-ui.com/react/components/password-field)
 */
export function PasswordFieldToggleIndicator(
  props: PasswordFieldToggleIndicatorProps,
): JSX.Element {
  const root = usePasswordFieldRootContext()
  const toggleDisabled = useOptionalPasswordFieldToggleContext()

  const revealed = (): boolean => root.state().revealed
  // Inside a toggle, the indicator follows the toggle's own `disabled` prop too.
  const disabled = (): boolean => (toggleDisabled ? toggleDisabled() : root.state().disabled)

  // Without `match`, the indicator always renders and reflects the state through `data-revealed`.
  const rendered = (): boolean => props.match === undefined || (props.match === 'on') === revealed()

  const transition = createTransitionStatus({ open: rendered })

  const [indicatorElement, setIndicatorElement] = createSignal<HTMLSpanElement | null>(null)

  createEffect(
    () => indicatorElement(),
    (el) => {
      if (!el) {
        return
      }
      return transition.registerElement(el)
    },
  )

  const state = (): PasswordFieldToggleIndicatorState => ({
    revealed: revealed(),
    disabled: disabled(),
    transitionStatus: transition.transitionStatus(),
  })

  const rest = omit(props, 'match', 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (
            p: Record<string, unknown>,
            s: PasswordFieldToggleIndicatorState,
          ) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Show when={transition.mounted()}>
      <Render
        aria-hidden="true"
        data-revealed={revealed() ? '' : undefined}
        data-disabled={disabled() ? '' : undefined}
        data-starting-style={transition.dataAttrs['data-starting-style']}
        data-ending-style={transition.dataAttrs['data-ending-style']}
        {...rest}
        ref={[props.ref, (el) => setIndicatorElement(el as HTMLSpanElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </Show>
  )
}

export namespace PasswordFieldToggleIndicator {
  export type State = PasswordFieldToggleIndicatorState
  export type Props = PasswordFieldToggleIndicatorProps
}
