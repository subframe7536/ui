import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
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
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    positioning.setArrowElement(node)
    return () => {
      positioning.setArrowElement(undefined)
    }
  })

  const state = (): NavigationMenuArrowState => ({
    open: root.open(),
    side: positioning.side(),
    align: positioning.align(),
    uncentered: positioning.arrowUncentered(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const arrowStyles = positioning.arrowStyles()
    const disableTransition =
      root.transitionStatus() === 'starting' ? { transition: 'none' } : undefined
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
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

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NavigationMenuArrowState) => JSX.Element)(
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
      aria-hidden="true"
      data-open={root.open() ? '' : undefined}
      data-closed={root.open() ? undefined : ''}
      data-side={positioning.side()}
      data-align={positioning.align()}
      data-uncentered={positioning.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace NavigationMenuArrow {
  export type State = NavigationMenuArrowState
  export type Props = NavigationMenuArrowProps
}
