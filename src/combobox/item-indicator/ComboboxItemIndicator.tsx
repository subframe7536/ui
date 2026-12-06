import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, Show } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useComboboxItemContext } from '../item/ComboboxItemContext'

export interface ComboboxItemIndicatorState extends Record<string, unknown> {
  /**
   * Whether the item is selected.
   */
  selected: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface ComboboxItemIndicatorProps extends BaseUIComponentProps<
  'span',
  ComboboxItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the item is not selected.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the item is selected.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxItemIndicator(props: ComboboxItemIndicatorProps): JSX.Element {
  const itemCtx = useComboboxItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const transition = createTransitionStatus({
    open: itemCtx.selected,
  })

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  const state: ComboboxItemIndicatorState = {
    get selected() {
      return itemCtx.selected()
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'keepMounted', 'class', 'style', 'ref')

  return (
    <Show when={props.keepMounted || transition.mounted()}>
      <Render
        defaultTag="span"
        render={props.render}
        state={state}
        aria-hidden="true"
        data-selected={itemCtx.selected() ? '' : undefined}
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

export namespace ComboboxItemIndicator {
  export type State = ComboboxItemIndicatorState
  export type Props = ComboboxItemIndicatorProps
}
