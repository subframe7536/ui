import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuRadioItemContext } from '../radio-item/MenuRadioItemContext'

export interface MenuRadioItemIndicatorState extends Record<string, unknown> {
  /**
   * Whether the radio item is currently selected.
   */
  checked: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface MenuRadioItemIndicatorProps extends BaseUIComponentProps<
  'span',
  MenuRadioItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the radio item is inactive.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the radio item is selected.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuRadioItemIndicator(props: MenuRadioItemIndicatorProps): JSX.Element {
  const item = useMenuRadioItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const transition = createTransitionStatus({ open: item.checked })

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  const shouldRender = () => Boolean(props.keepMounted) || transition.mounted()

  const state: MenuRadioItemIndicatorState = {
    get checked() {
      return item.checked()
    },
    get disabled() {
      return item.disabled()
    },
    get highlighted() {
      return item.highlighted()
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'keepMounted', 'class', 'style', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="span"
        render={props.render}
        state={state}
        aria-hidden="true"
        data-checked={item.checked() ? '' : undefined}
        data-unchecked={item.checked() ? undefined : ''}
        data-highlighted={item.highlighted() ? '' : undefined}
        data-disabled={item.disabled() ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
      />
    </Show>
  )
}

export namespace MenuRadioItemIndicator {
  export type Props = MenuRadioItemIndicatorProps
  export type State = MenuRadioItemIndicatorState
}
