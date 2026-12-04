import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxBackdropState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface ComboboxBackdropProps extends BaseUIComponentProps<'div', ComboboxBackdropState> {}

/**
 * An overlay displayed beneath the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxBackdrop(props: ComboboxBackdropProps): JSX.Element {
  const ctx = useComboboxRootContext()

  const state = (): ComboboxBackdropState => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
  })

  const resolvedStyle = createMemo<JSX.CSSProperties | string>(() => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    const baseStyle: JSX.CSSProperties = {
      'user-select': 'none',
      '-webkit-user-select': 'none',
    }
    if (typeof userStyle === 'string') {
      return `user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  })

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxBackdropState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
      role="presentation"
      hidden={!ctx.mounted()}
      {...ctx.transition.dataAttrs}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace ComboboxBackdrop {
  export type State = ComboboxBackdropState
  export type Props = ComboboxBackdropProps
}
