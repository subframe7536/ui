import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const state = (): MenuRadioItemIndicatorState => ({
    checked: item.checked(),
    disabled: item.disabled(),
    highlighted: item.highlighted(),
    transitionStatus: transition.transitionStatus(),
  })

  const rest = omit(props, 'render', 'keepMounted', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (
            p: Record<string, unknown>,
            s: MenuRadioItemIndicatorState,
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
    <Show when={shouldRender()}>
      <Render
        aria-hidden="true"
        data-checked={item.checked() ? '' : undefined}
        data-unchecked={item.checked() ? undefined : ''}
        data-highlighted={item.highlighted() ? '' : undefined}
        data-disabled={item.disabled() ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </Show>
  )
}

export namespace MenuRadioItemIndicator {
  export type Props = MenuRadioItemIndicatorProps
  export type State = MenuRadioItemIndicatorState
}
