import { createEffect, createMemo, createSignal, untrack } from 'solid-js'
import type { Accessor, Setter } from 'solid-js'

import { REASONS } from '../../internals/reasons'
import { createId } from '../../internals/utils'
import { useOptionalMenuGroupContext } from '../group/MenuGroupContext'
import type { MenuItemEntry, MenuRootContextValue } from '../root/MenuRootContext'

export interface CreateMenuItemOptions {
  /** Menu root context (or reactive accessor for submenu triggers whose parent can be resolved lazily). */
  menuContext: MenuRootContextValue | Accessor<MenuRootContextValue | undefined>
  /** Prefix used when generating a fallback element ID. */
  idPrefix: string
  /** Reactive ID override from component props. */
  id: Accessor<string | boolean | null | undefined>
  /** Reactive label override from component props. */
  label: Accessor<string | undefined>
  /** Reactive disabled state; defaults to `false` (used by non-disabled items like links). */
  disabled?: Accessor<boolean>
  /** Optional extra fields merged into the registered `MenuItemEntry` (e.g., `isSubmenuTrigger`, `openSubmenu`). */
  extraEntry?: Partial<MenuItemEntry>
}

export interface MenuItemBehavior {
  id: Accessor<string>
  el: Accessor<HTMLElement | undefined>
  setEl: Setter<HTMLElement | undefined>
  highlighted: Accessor<boolean>
  isVisible: Accessor<boolean>
  getLabel: () => string
  handlePointerMove: (event: PointerEvent) => void
  handlePointerLeave: (event: PointerEvent) => void
  handleFocus: (event: FocusEvent) => void
}

/**
 * Shared reactive setup for Menu items (`Item`, `CheckboxItem`, `RadioItem`, `LinkItem`, `SubmenuTrigger`).
 * Unifies DOM collection registration, filter registration, O(1) highlight lookup,
 * hover highlighting, and focus synchronization.
 */
export function createMenuItem(options: CreateMenuItemOptions): MenuItemBehavior {
  const menuContextOption = options.menuContext
  const getMenu: Accessor<MenuRootContextValue | undefined> =
    'open' in menuContextOption ? () => menuContextOption : menuContextOption
  const staticMenu = untrack(getMenu)
  const filterCtx = staticMenu?.filterContext ?? null
  const groupCtx = useOptionalMenuGroupContext()

  const id = createId(options.id, options.idPrefix)
  const [el, setEl] = createSignal<HTMLElement>()
  const disabled: Accessor<boolean> = options.disabled ?? (() => false)

  const highlighted: Accessor<boolean> = staticMenu?.useItemHighlighted
    ? staticMenu.useItemHighlighted(id)
    : () => getMenu()?.highlightedItemId() === id()

  const getLabel = (): string => options.label() ?? el()?.textContent?.trim() ?? ''

  const isVisible = createMemo(() => {
    if (!filterCtx || filterCtx.isFilteringDisabled()) {
      return true
    }
    return filterCtx.matchesItem(getLabel())
  })

  createEffect(
    () => ({ itemId: id(), menu: getMenu() }),
    ({ itemId, menu }) => {
      if (!menu) {
        return
      }
      return menu.registerItem({
        id: itemId,
        element: el,
        disabled,
        label: getLabel,
        visible: isVisible,
        ...options.extraEntry,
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

  function handlePointerMove(event: PointerEvent) {
    const menu = untrack(getMenu)
    if (!menu || event.pointerType === 'touch') {
      return
    }
    if (!untrack(menu.highlightItemOnHover) || untrack(disabled)) {
      return
    }
    if (!untrack(highlighted)) {
      menu.highlightItemById(untrack(id), REASONS.pointer, event, !menu.virtualFocus())
    }
    menu.closeAllSubmenus(REASONS.siblingOpen, event)
  }

  function handlePointerLeave(event: PointerEvent) {
    const menu = untrack(getMenu)
    if (!menu || event.pointerType === 'touch' || !untrack(menu.highlightItemOnHover)) {
      return
    }
    if (filterCtx && untrack(filterCtx.autoHighlight) === 'always') {
      return
    }
    if (untrack(highlighted)) {
      menu.setHighlightedIndex(null, REASONS.pointer, event, false)
    }
  }

  function handleFocus(event: FocusEvent) {
    const menu = untrack(getMenu)
    if (menu && !untrack(disabled) && !untrack(highlighted)) {
      menu.highlightItemById(untrack(id), REASONS.none, event, false)
    }
  }

  return {
    id,
    el,
    setEl,
    highlighted,
    isVisible,
    getLabel,
    handlePointerMove,
    handlePointerLeave,
    handleFocus,
  }
}
