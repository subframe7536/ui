import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

export interface NavigationMenuBackdropState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open.
   */
  open: boolean
  /**
   * The transition status of the popup.
   */
  transitionStatus: TransitionStatus
}

export interface NavigationMenuBackdropProps extends BaseUIComponentProps<
  'div',
  NavigationMenuBackdropState
> {}

/**
 * A backdrop for the navigation menu popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuBackdrop(props: NavigationMenuBackdropProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return root.transition.registerElement(node)
  })

  const state = (): NavigationMenuBackdropState => ({
    open: root.open(),
    transitionStatus: root.transitionStatus(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      'user-select': 'none',
      '-webkit-user-select': 'none',
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuBackdropState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
    <Render
      role="presentation"
      hidden={!root.mounted() ? true : undefined}
      {...root.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace NavigationMenuBackdrop {
  export type State = NavigationMenuBackdropState
  export type Props = NavigationMenuBackdropProps
}
