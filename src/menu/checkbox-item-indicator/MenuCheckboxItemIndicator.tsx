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

import { useMenuCheckboxItemContext } from '../checkbox-item/MenuCheckboxItemContext'

export interface MenuCheckboxItemIndicatorState extends Record<string, unknown> {
  /**
   * Whether the checkbox item is currently ticked.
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

export interface MenuCheckboxItemIndicatorProps extends BaseUIComponentProps<
  'span',
  MenuCheckboxItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the checkbox item is not checked.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the checkbox item is ticked.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuCheckboxItemIndicator(props: MenuCheckboxItemIndicatorProps): JSX.Element {
  const item = useMenuCheckboxItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const transition = createTransitionStatus({ open: item.checked })

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  const shouldRender = () => Boolean(props.keepMounted) || transition.mounted()

  const state = (): MenuCheckboxItemIndicatorState => ({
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
            s: MenuCheckboxItemIndicatorState,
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

export namespace MenuCheckboxItemIndicator {
  export type Props = MenuCheckboxItemIndicatorProps
  export type State = MenuCheckboxItemIndicatorState
}
