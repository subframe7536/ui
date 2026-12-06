import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId, EMPTY_STATE } from '../../internals/utils'

import { NavigationMenuItemProvider } from './NavigationMenuItemContext'

export interface NavigationMenuItemState extends Record<string, unknown> {}

export interface NavigationMenuItemProps extends BaseUIComponentProps<
  'li',
  NavigationMenuItemState
> {
  /**
   * A unique value that identifies this navigation menu item.
   * If no value is provided, a unique ID will be generated automatically.
   * Use when controlling the navigation menu programmatically.
   */
  value?: any
}

/**
 * An individual navigation menu item.
 * Renders a `<li>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuItem(props: NavigationMenuItemProps): JSX.Element {
  const fallbackValue = createId(undefined, 'nav-item')
  const value = () => (props.value !== undefined ? props.value : fallbackValue())

  const rest = omit(props, 'value', 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'li'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuItemState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <li {...(p as ElementPropsOf<'li'>)} />
  }

  return (
    <NavigationMenuItemProvider value={{ value }}>
      <Render
        {...rest}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </NavigationMenuItemProvider>
  )
}

export namespace NavigationMenuItem {
  export type State = NavigationMenuItemState
  export type Props = NavigationMenuItemProps
}
