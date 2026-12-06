import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuPositionerContext } from '../positioner/MenuPositionerContext'
import { useMenuRootContext } from '../root/MenuRootContext'
import type { MenuInstantType } from '../root/MenuRootContext'

export interface MenuViewportState extends Record<string, unknown> {
  /**
   * The activation direction of the transitioned content.
   */
  activationDirection: string | undefined
  /**
   * Whether the viewport is currently transitioning between contents.
   */
  transitioning: boolean
  /**
   * Present if animations should be instant.
   */
  instant: MenuInstantType
}

export interface MenuViewportProps extends BaseUIComponentProps<'div', MenuViewportState> {
  /**
   * The content to render inside the transition container.
   */
  children?: JSX.Element
}

/**
 * A viewport for displaying content transitions.
 * This component is only required if one popup can be opened by multiple triggers, its content
 * changes based on the trigger, and switching between them is animated.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuViewport(props: MenuViewportProps): JSX.Element {
  const ctx = useMenuRootContext()
  useMenuPositionerContext()

  const state: MenuViewportState = {
    get activationDirection() {
      return ctx.activationDirection()
    },
    get transitioning() {
      return false
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'children')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      data-activation-direction={ctx.activationDirection()}
      data-instant={ctx.instantType()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    >
      <div data-current="">{props.children}</div>
    </Render>
  )
}

export namespace MenuViewport {
  export type Props = MenuViewportProps
  export type State = MenuViewportState
}
