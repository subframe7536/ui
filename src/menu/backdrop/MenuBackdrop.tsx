import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuRootContext } from '../root/MenuRootContext'

export interface MenuBackdropState extends Record<string, unknown> {
  /**
   * Whether the menu is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface MenuBackdropProps extends BaseUIComponentProps<'div', MenuBackdropState> {}

/**
 * An overlay displayed beneath the menu popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuBackdrop(props: MenuBackdropProps): JSX.Element {
  const ctx = useMenuRootContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    const p = untrack(ctx.parent)
    if (p.type === 'context-menu') {
      p.context.backdropRef.current = node
    }
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state: MenuBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const baseStyle: JSX.CSSProperties = {
      'pointer-events': ctx.openReason() === REASONS.triggerHover ? 'none' : undefined,
      'user-select': 'none',
      '-webkit-user-select': 'none',
    }
    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      const pointerPart = ctx.openReason() === REASONS.triggerHover ? 'pointer-events:none;' : ''
      return `${pointerPart}user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      role="presentation"
      hidden={!ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace MenuBackdrop {
  export type Props = MenuBackdropProps
  export type State = MenuBackdropState
}
