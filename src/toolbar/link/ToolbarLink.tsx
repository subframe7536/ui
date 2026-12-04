import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { ToolbarRoot } from '../root/ToolbarRoot'
import { useToolbarRootContext } from '../root/ToolbarRootContext'
import type { ToolbarCompositeItem } from '../root/ToolbarRootContext'

export interface ToolbarLinkState extends Record<string, unknown> {
  /**
   * The component orientation.
   */
  orientation: ToolbarRoot.Orientation
}

export interface ToolbarLinkProps extends BaseUIComponentProps<'a', ToolbarLinkState> {}

/**
 * A link component.
 * Renders an `<a>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarLink(props: ToolbarLinkProps): JSX.Element {
  const rootContext = useToolbarRootContext()

  const orientation = () => rootContext.orientation()

  const [linkElement, setLinkElement] = createSignal<HTMLElement | null>(null)

  const compositeItem: ToolbarCompositeItem = {
    element: () => linkElement() ?? undefined,
    // Links cannot be disabled, but they still occupy a focusable composite item slot.
    disabled: () => false,
  }

  createEffect(linkElement, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerItem(compositeItem)
  })

  const state = (): ToolbarLinkState => ({
    get orientation() {
      return orientation()
    },
  })

  const tabIndex = (): number | string =>
    typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
      ? props.tabindex
      : rootContext.getItemTabIndex(compositeItem)

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'tabindex')

  const Render = (p: RenderElementProps<'a'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToolbarLinkState) => JSX.Element)(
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
      data-orientation={orientation()}
      tabindex={tabIndex()}
      {...rest}
      ref={[props.ref, (el) => setLinkElement(el as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace ToolbarLink {
  export type State = ToolbarLinkState
  export type Props = ToolbarLinkProps
}
