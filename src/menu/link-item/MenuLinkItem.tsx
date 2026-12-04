import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

import { useOptionalMenuFilterContext } from '../filter-root/MenuFilterContext'
import { useOptionalMenuGroupContext } from '../group/MenuGroupContext'
import { useMenuRootContext } from '../root/MenuRootContext'

export interface MenuLinkItemState extends Record<string, unknown> {
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
}

export interface MenuLinkItemProps extends BaseUIComponentProps<'a', MenuLinkItemState> {
  /**
   * Overrides the text used for keyboard text navigation and filtering.
   * Falls back to the rendered text when not provided.
   */
  label?: string | undefined
  /**
   * Whether to close the menu when the item is clicked.
   * @default false
   */
  closeOnClick?: boolean | undefined
}

/**
 * A link in the menu that can be used to navigate to a different page or section.
 * Renders an `<a>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuLinkItem(props: MenuLinkItemProps): JSX.Element {
  const ctx = useMenuRootContext()
  const filterCtx = useOptionalMenuFilterContext()
  const groupCtx = useOptionalMenuGroupContext()
  const id = createId(() => props.id, 'menu-link-item')
  const [el, setEl] = createSignal<HTMLElement>()

  const highlighted = createMemo(() => ctx.highlightedItemId() === id())
  const getLabel = (): string => props.label ?? el()?.textContent?.trim() ?? ''

  const isVisible = createMemo(() => {
    if (!filterCtx || filterCtx.isFilteringDisabled()) {
      return true
    }
    return filterCtx.matchesItem(getLabel())
  })

  createEffect(
    () => ({ itemId: id() }),
    ({ itemId }) => {
      return ctx.registerItem({
        id: itemId,
        element: el,
        disabled: () => false,
        label: getLabel,
        visible: isVisible,
      })
    },
  )

  createEffect(
    () => ({ itemId: id() }),
    ({ itemId }) => {
      if (!filterCtx) {
        return
      }
      return filterCtx.registerFilterItem({
        id: itemId,
        getText: getLabel,
        groupId: groupCtx ? untrack(groupCtx.groupId) : undefined,
      })
    },
  )

  function handleClick(event: MouseEvent) {
    if (props.closeOnClick) {
      ctx.closeTree(REASONS.itemPress, event)
    }
  }

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType === 'touch' || !untrack(ctx.highlightItemOnHover)) {
      return
    }
    if (!untrack(highlighted)) {
      ctx.highlightItemById(untrack(id), REASONS.pointer, event, !ctx.virtualFocus())
    }
    ctx.closeAllSubmenus(REASONS.siblingOpen, event)
  }

  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType === 'touch' || !untrack(ctx.highlightItemOnHover)) {
      return
    }
    if (filterCtx && untrack(filterCtx.autoHighlight) === 'always') {
      return
    }
    if (untrack(highlighted)) {
      ctx.setHighlightedIndex(null, REASONS.pointer, event, false)
    }
  }

  function handleFocus(event: FocusEvent) {
    if (!untrack(highlighted)) {
      ctx.highlightItemById(untrack(id), REASONS.none, event, false)
    }
  }

  const state = (): MenuLinkItemState => ({
    highlighted: highlighted(),
  })

  const rest = omit(
    props,
    'render',
    'label',
    'id',
    'closeOnClick',
    'class',
    'style',
    'ref',
    'onClick',
    'onPointerMove',
    'onPointerLeave',
    'onFocus',
  )

  const Render = (p: RenderElementProps<'a'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuLinkItemState) => JSX.Element)(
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
      id={id()}
      role="menuitem"
      tabindex={highlighted() && !ctx.virtualFocus() ? 0 : -1}
      hidden={!isVisible() ? true : undefined}
      data-highlighted={highlighted() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, handleClick)}
      onPointerMove={composeHandlers(props.onPointerMove, handlePointerMove)}
      onPointerLeave={composeHandlers(props.onPointerLeave, handlePointerLeave)}
      onFocus={composeHandlers(props.onFocus, handleFocus)}
    />
  )
}

export namespace MenuLinkItem {
  export type State = MenuLinkItemState
  export type Props = MenuLinkItemProps
}
