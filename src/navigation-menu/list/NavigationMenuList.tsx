import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createCompositeNavigation } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import { NavigationMenuCompositeProvider } from '../utils/compositeContext'

export interface NavigationMenuListState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open.
   */
  open: boolean
}

export interface NavigationMenuListProps extends BaseUIComponentProps<
  'ul',
  NavigationMenuListState
> {}

/**
 * Contains a list of navigation menu items.
 * Renders a `<ul>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuList(props: NavigationMenuListProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const direction = useDirection()

  const composite = createCompositeNavigation({
    orientation: root.orientation,
    direction,
    loop: () => false,
    manageFocus: () => true,
  })

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (root.nested()) {
      return
    }

    if (!event.defaultPrevented) {
      composite.handleKeyDown(event)
    }

    // Block propagation even when the end of the list is reached.
    const orientation = untrack(root.orientation)
    const shouldStop =
      (orientation === 'horizontal' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) ||
      (orientation === 'vertical' && (event.key === 'ArrowUp' || event.key === 'ArrowDown'))

    if (shouldStop) {
      event.stopPropagation()
    }
  }

  const state = (): NavigationMenuListState => ({
    open: root.open(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'onKeyDown')

  const Render = (p: RenderElementProps<'ul'>): JSX.Element => {
    const renderProp = untrack(() => props.render)
    if (typeof renderProp === 'function') {
      return untrack(() =>
        (renderProp as (p: Record<string, unknown>, s: NavigationMenuListState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof renderProp === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <ul {...(p as ElementPropsOf<'ul'>)} />
  }

  const renderList = (): JSX.Element => (
    <Render
      {...rest}
      ref={props.ref}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onKeyDown={
        composeHandlers(props.onKeyDown, handleKeyDown) as ElementPropsOf<'ul'>['onKeyDown']
      }
    />
  )

  // When nested, skip providing a new composite context so triggers participate
  // in the parent Content's composite navigation context.
  if (root.nested()) {
    return renderList()
  }

  return (
    <NavigationMenuCompositeProvider value={composite}>
      {renderList()}
    </NavigationMenuCompositeProvider>
  )
}

export namespace NavigationMenuList {
  export type State = NavigationMenuListState
  export type Props = NavigationMenuListProps
}
