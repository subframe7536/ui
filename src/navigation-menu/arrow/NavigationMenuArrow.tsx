import { isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, onCleanup } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useNavigationMenuPositionerContext } from '../positioner/NavigationMenuPositionerContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

export interface NavigationMenuArrowState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface NavigationMenuArrowProps extends BaseUIComponentProps<
  'div',
  NavigationMenuArrowState
> {}

/**
 * Displays an element pointing toward the navigation menu's current anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuArrow(props: NavigationMenuArrowProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const positioning = useNavigationMenuPositionerContext()

  onCleanup(() => {
    if (!isServer) {
      positioning.setArrowElement(undefined)
    }
  })

  const state: NavigationMenuArrowState = {
    get open() {
      return root.open()
    },
    get side() {
      return positioning.side()
    },
    get align() {
      return positioning.align()
    },
    get uncentered() {
      return positioning.arrowUncentered()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const arrowStyles = positioning.arrowStyles()
    const disableTransition =
      root.transitionStatus() === 'starting' ? { transition: 'none' } : undefined
    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      const prefix = disableTransition ? 'transition:none;' : ''
      return `position:absolute;${prefix}${userStyle}`
    }
    return {
      ...arrowStyles,
      ...disableTransition,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      aria-hidden="true"
      data-open={root.open() ? '' : undefined}
      data-closed={root.open() ? undefined : ''}
      data-side={positioning.side()}
      data-align={positioning.align()}
      data-uncentered={positioning.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => positioning.setArrowElement(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace NavigationMenuArrow {
  export type State = NavigationMenuArrowState
  export type Props = NavigationMenuArrowProps
}
