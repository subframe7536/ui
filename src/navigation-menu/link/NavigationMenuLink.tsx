import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type { CompositeItem } from '../../internals/composite'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import { useOptionalNavigationMenuCompositeContext } from '../utils/compositeContext'
import { isOutsideMenuEvent } from '../utils/isOutsideMenuEvent'

export interface NavigationMenuLinkState extends Record<string, unknown> {
  /**
   * Whether the link is the currently active page.
   */
  active: boolean
}

export interface NavigationMenuLinkProps extends BaseUIComponentProps<
  'a',
  NavigationMenuLinkState
> {
  /**
   * Whether the link is the currently active page.
   * @default false
   */
  active?: boolean | undefined
  /**
   * Whether to close the navigation menu when the link is clicked.
   * @default false
   */
  closeOnClick?: boolean | undefined
}

/**
 * A link in the navigation menu that can be used to navigate to a different page or section.
 * Renders an `<a>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuLink(props: NavigationMenuLinkProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const composite = useOptionalNavigationMenuCompositeContext()
  const [linkElement, setLinkElement] = createSignal<HTMLElement>()

  const active = (): boolean => Boolean(props.active)
  const closeOnClick = (): boolean => Boolean(props.closeOnClick)

  const compositeItem: CompositeItem = {
    element: linkElement,
  }

  createEffect(linkElement, (el) => {
    if (!el || !composite) {
      return
    }
    return composite.registerItem(compositeItem)
  })

  const state = (): NavigationMenuLinkState => ({
    active: active(),
  })

  const handleClick = (event: MouseEvent): void => {
    if (untrack(closeOnClick)) {
      root.setValue(
        null,
        createChangeEventDetails(REASONS.linkPress, event, event.currentTarget as Element),
      )
    }
  }

  const handleFocus = (): void => {
    if (!composite) {
      return
    }
    const idx = untrack(composite.items).indexOf(compositeItem)
    if (idx > -1) {
      composite.setActiveIndex(idx)
    }
  }

  const handleBlur = (event: FocusEvent): void => {
    const positionerEl = untrack(root.positionerElement)
    const popupEl = untrack(root.popupElement)
    if (
      positionerEl &&
      popupEl &&
      isOutsideMenuEvent(
        {
          currentTarget: event.currentTarget as HTMLElement | null,
          relatedTarget: event.relatedTarget,
        },
        {
          popupElement: popupEl,
          rootElement: untrack(root.rootElement),
          descendantContains: root.descendantContains,
        },
      )
    ) {
      root.setValue(null, createChangeEventDetails(REASONS.focusOut, event))
    }
  }

  const rest = omit(
    props,
    'active',
    'closeOnClick',
    'render',
    'class',
    'style',
    'ref',
    'onClick',
    'onFocus',
    'onBlur',
  )

  const Render = (p: RenderElementProps<'a'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NavigationMenuLinkState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <a {...(p as ElementPropsOf<'a'>)} />
  }

  return (
    <Render
      aria-current={active() ? 'page' : undefined}
      data-active={active() ? '' : undefined}
      {...rest}
      ref={[props.ref, (el) => setLinkElement(el as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, handleClick) as ElementPropsOf<'a'>['onClick']}
      onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'a'>['onFocus']}
      onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'a'>['onBlur']}
    />
  )
}

export namespace NavigationMenuLink {
  export type State = NavigationMenuLinkState
  export type Props = NavigationMenuLinkProps
}
