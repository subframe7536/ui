import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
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
import { useMenuSubmenuRootContext } from '../submenu-root/MenuSubmenuRootContext'

export interface MenuSubmenuTriggerState extends Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
  /**
   * Whether the menu is currently open.
   */
  open: boolean
}

export interface MenuSubmenuTriggerProps extends BaseUIComponentProps<
  'div',
  MenuSubmenuTriggerState
> {
  /**
   * Whether the component renders a native `<button>` element when replacing it
   * via the `render` prop.
   * @default false
   */
  nativeButton?: boolean | undefined
  /**
   * Overrides the text used for keyboard text navigation and filtering.
   * Falls back to the rendered text when not provided.
   */
  label?: string | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * How long to wait before the menu may be opened on hover. Specified in milliseconds.
   * Requires the `openOnHover` prop.
   * @default 100
   */
  delay?: number | undefined
  /**
   * How long to wait before closing the menu that was opened on hover.
   * Specified in milliseconds.
   * Requires the `openOnHover` prop.
   * @default 0
   */
  closeDelay?: number | undefined
  /**
   * Whether the menu should also open when the trigger is hovered.
   * @default true
   */
  openOnHover?: boolean | undefined
}

/**
 * A menu item that opens a submenu.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuSubmenuTrigger(props: MenuSubmenuTriggerProps): JSX.Element {
  useMenuSubmenuRootContext()
  const ctx = useMenuRootContext()
  const filterCtx = useOptionalMenuFilterContext()
  const groupCtx = useOptionalMenuGroupContext()
  const id = createId(() => props.id, 'menu-submenu-trigger')
  const [el, setEl] = createSignal<HTMLElement>()

  const parentMenu = createMemo(() => {
    const p = ctx.parent()
    return p.type === 'menu' ? p.context : undefined
  })

  const disabled = createMemo(
    () => Boolean(props.disabled) || ctx.disabled() || Boolean(parentMenu()?.disabled()),
  )
  const nativeButton = createMemo(() => props.nativeButton ?? false)
  const openOnHover = createMemo(() => props.openOnHover ?? true)
  const highlighted = createMemo(() => parentMenu()?.highlightedItemId() === id())

  const getLabel = (): string => props.label ?? el()?.textContent?.trim() ?? ''

  const isVisible = createMemo(() => {
    if (!filterCtx || filterCtx.isFilteringDisabled()) {
      return true
    }
    return filterCtx.matchesItem(getLabel())
  })

  // Set this element as the submenu's trigger element
  createEffect(el, (node) => {
    ctx.setTriggerElement(node)
  })

  // Register as an item in the parent menu
  createEffect(
    () => ({ itemId: id(), p: parentMenu() }),
    ({ itemId, p }) => {
      if (!p) {
        return
      }
      return p.registerItem({
        id: itemId,
        element: el,
        disabled,
        label: getLabel,
        visible: isVisible,
        isSubmenuTrigger: true,
        openSubmenu(reason, event) {
          ctx.setOpen(true, reason, event, untrack(el), { triggerId: itemId })
          queueMicrotask(() => {
            const subItems = untrack(ctx.items)
            const firstEnabled = subItems.findIndex((item) => !untrack(item.disabled))
            if (firstEnabled >= 0) {
              ctx.setHighlightedIndex(firstEnabled, REASONS.keyboard, event, true)
            }
          })
        },
        closeSubmenu(reason, event) {
          ctx.setOpen(false, reason, event, untrack(el))
        },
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

  const button = createButtonBehavior({
    disabled,
    nativeButton,
  })

  function handleActivate(event: MouseEvent) {
    if (untrack(disabled)) {
      return
    }
    ctx.setOpen(true, REASONS.triggerPress, event, untrack(el), { triggerId: untrack(id) })
  }

  function handlePointerEnter(event: PointerEvent) {
    if (event.pointerType === 'touch' || untrack(disabled)) {
      return
    }
    const p = untrack(parentMenu)
    if (p && untrack(p.highlightItemOnHover)) {
      p.highlightItemById(untrack(id), REASONS.pointer, event, !p.virtualFocus())
    }
    ctx.cancelHoverClose()
    if (!untrack(openOnHover)) {
      return
    }
    ctx.scheduleHoverOpen(
      props.delay ?? 100,
      event,
      untrack(el),
      untrack(id),
      undefined,
      props.closeDelay ?? 0,
    )
  }

  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType === 'touch' || untrack(disabled)) {
      return
    }
    if (!untrack(openOnHover)) {
      return
    }
    if (untrack(ctx.open)) {
      ctx.scheduleHoverClose(props.closeDelay ?? 0, event)
    } else {
      ctx.cancelHoverTimers()
    }
  }

  function handleFocus(event: FocusEvent) {
    const p = untrack(parentMenu)
    if (p && !untrack(disabled) && !untrack(highlighted)) {
      p.highlightItemById(untrack(id), REASONS.none, event, false)
    }
  }

  const state = (): MenuSubmenuTriggerState => ({
    disabled: disabled(),
    highlighted: highlighted(),
    open: ctx.open(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'label',
    'id',
    'disabled',
    'delay',
    'closeDelay',
    'openOnHover',
    'class',
    'style',
    'ref',
    'onClick',
    'onKeyDown',
    'onKeyUp',
    'onPointerEnter',
    'onPointerLeave',
    'onFocus',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuSubmenuTriggerState) => JSX.Element)(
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
      id={id()}
      role="menuitem"
      tabindex={highlighted() && !parentMenu()?.virtualFocus() ? 0 : -1}
      hidden={!isVisible() ? true : undefined}
      aria-haspopup="menu"
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={ctx.open() ? (ctx.listId() ?? ctx.popupId()) : undefined}
      aria-disabled={disabled() ? 'true' : undefined}
      data-popup-open={ctx.open() ? '' : undefined}
      data-highlighted={highlighted() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={(event: MouseEvent) => {
        if (untrack(disabled)) {
          event.preventDefault()
          event.stopPropagation()
          return
        }
        composeHandlers(props.onClick, (e: MouseEvent) => {
          button.handleClick(e, handleActivate)
        })(event as MouseEvent & { currentTarget: HTMLDivElement; target: Element })
      }}
      onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
      onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
      onPointerEnter={composeHandlers(props.onPointerEnter, handlePointerEnter)}
      onPointerLeave={composeHandlers(props.onPointerLeave, handlePointerLeave)}
      onFocus={composeHandlers(props.onFocus, handleFocus)}
    />
  )
}

export namespace MenuSubmenuTrigger {
  export type Props = MenuSubmenuTriggerProps
  export type State = MenuSubmenuTriggerState
}
