import { Portal, dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

import { NavigationMenuPortalProvider } from './NavigationMenuPortalContext'

export interface NavigationMenuPortalState extends Record<string, unknown> {}

export interface NavigationMenuPortalProps extends BaseUIComponentProps<
  'div',
  NavigationMenuPortalState
> {
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuPortal(props: NavigationMenuPortalProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || root.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuPortalState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Show when={shouldRender()}>
      <NavigationMenuPortalProvider value={{ keepMounted }}>
        <Portal mount={props.container ?? undefined}>
          <Render
            {...rest}
            ref={props.ref}
            class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
            style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
          />
        </Portal>
      </NavigationMenuPortalProvider>
    </Show>
  )
}

export namespace NavigationMenuPortal {
  export type State = NavigationMenuPortalState
  export type Props = NavigationMenuPortalProps
}
