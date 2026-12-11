import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createPopupViewport } from '../../internals/overlay/popup-viewport'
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

  const viewport = createPopupViewport({
    open: ctx.open,
    mounted: ctx.mounted,
    activeTriggerId: ctx.activeTriggerId,
    triggerElement: ctx.triggerElement,
    activationDirection: ctx.activationDirection,
    payload: ctx.payload,
    popupElement: ctx.popupElement,
    positionerElement: ctx.positionerElement,
    side: ctx.side,
    children: () => props.children,
  })

  const state: MenuViewportState = {
    get activationDirection() {
      return viewport.activationDirection()
    },
    get transitioning() {
      return viewport.transitioning()
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const rest = omit(props, 'children')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-activation-direction={viewport.activationDirection()}
      data-transitioning={viewport.transitioning() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
    >
      {viewport.renderChildren()}
    </Render>
  )
}

export namespace MenuViewport {
  export type Props = MenuViewportProps
  export type State = MenuViewportState
}
