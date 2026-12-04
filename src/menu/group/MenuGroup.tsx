import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

import { useOptionalMenuFilterContext } from '../filter-root/MenuFilterContext'
import { MenuGroupProvider } from './MenuGroupContext'

export interface MenuGroupState extends Record<string, unknown> {}

export interface MenuGroupProps extends BaseUIComponentProps<'div', MenuGroupState> {
  /**
   * The content of the component.
   */
  children?: JSX.Element
}

const EMPTY_STATE: MenuGroupState = {}

/**
 * Groups related menu items with the corresponding label.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuGroup(props: MenuGroupProps): JSX.Element {
  const filterCtx = useOptionalMenuFilterContext()
  const groupId = createId(() => props.id, 'menu-group')
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const isVisible = createMemo(() => {
    if (!filterCtx || filterCtx.isFilteringDisabled()) {
      return true
    }
    return filterCtx.hasVisibleItemsInGroup(groupId())
  })

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuGroupState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
    <MenuGroupProvider value={{ groupId, labelId, setLabelId }}>
      <Render
        role="group"
        aria-labelledby={props['aria-labelledby'] ?? labelId()}
        hidden={!isVisible() ? true : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </MenuGroupProvider>
  )
}

export namespace MenuGroup {
  export type Props = MenuGroupProps
  export type State = MenuGroupState
}
