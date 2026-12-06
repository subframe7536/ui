import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'

import { useMenuCheckableItemContext } from './MenuCheckableItemContext'

export interface MenuItemIndicatorState extends Record<string, unknown> {
  checked: boolean
  disabled: boolean
  highlighted: boolean
  transitionStatus: TransitionStatus
}

export interface MenuItemIndicatorProps extends BaseUIComponentProps<
  'span',
  MenuItemIndicatorState
> {
  keepMounted?: boolean | undefined
}

/**
 * Shared render implementation for `Menu.CheckboxItemIndicator` and `Menu.RadioItemIndicator`.
 */
export function renderMenuItemIndicator(
  variant: 'checkbox' | 'radio',
  props: MenuItemIndicatorProps,
): JSX.Element {
  const item = useMenuCheckableItemContext(variant)
  const [el, setEl] = createSignal<HTMLElement>()

  const transition = createTransitionStatus({ open: item.checked })

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  const shouldRender = () => Boolean(props.keepMounted) || transition.mounted()

  const state: MenuItemIndicatorState = {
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

  const rest = omit(props, 'keepMounted', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="span"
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
      />
    </Show>
  )
}
