import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useNavigationMenuItemContext } from '../item/NavigationMenuItemContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

export interface NavigationMenuIconState extends Record<string, unknown> {
  /**
   * Whether the navigation menu is open and the item is active.
   */
  open: boolean
}

export interface NavigationMenuIconProps extends BaseUIComponentProps<
  'span',
  NavigationMenuIconState
> {}

/**
 * An icon that indicates that the trigger button opens a menu.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuIcon(props: NavigationMenuIconProps): JSX.Element {
  const item = useNavigationMenuItemContext()
  const root = useNavigationMenuRootContext()

  const isActiveItem = (): boolean => root.open() && root.value() === item.value()

  const state = (): NavigationMenuIconState => ({
    open: isActiveItem(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'children')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuIconState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Render
      aria-hidden="true"
      data-popup-open={isActiveItem() ? '' : undefined}
      {...rest}
      ref={props.ref}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      {props.children ?? '▼'}
    </Render>
  )
}

export namespace NavigationMenuIcon {
  export type State = NavigationMenuIconState
  export type Props = NavigationMenuIconProps
}
