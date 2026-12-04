import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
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
import type { MenuRootChangeEventDetails, MenuRootChangeEventReason } from '../root/MenuRootContext'

import { MenuCheckboxItemProvider } from './MenuCheckboxItemContext'

export type MenuCheckboxItemChangeEventReason = MenuRootChangeEventReason
export type MenuCheckboxItemChangeEventDetails = MenuRootChangeEventDetails

export interface MenuCheckboxItemState extends Record<string, unknown> {
  /**
   * Whether the checkbox item should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the checkbox item is currently highlighted.
   */
  highlighted: boolean
  /**
   * Whether the checkbox item is currently ticked.
   */
  checked: boolean
}

export interface MenuCheckboxItemProps extends BaseUIComponentProps<'div', MenuCheckboxItemState> {
  /**
   * Whether the component renders a native `<button>` element when replacing it
   * via the `render` prop.
   * @default false
   */
  nativeButton?: boolean | undefined
  /**
   * Whether the checkbox item is currently ticked.
   * To render an uncontrolled checkbox item, use the `defaultChecked` prop instead.
   */
  checked?: boolean | undefined
  /**
   * Whether the checkbox item is initially ticked.
   * To render a controlled checkbox item, use the `checked` prop instead.
   * @default false
   */
  defaultChecked?: boolean | undefined
  /**
   * Event handler called when the checkbox item is ticked or unticked.
   */
  onCheckedChange?:
    | ((checked: boolean, eventDetails: MenuCheckboxItemChangeEventDetails) => void)
    | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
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
 * A menu item that toggles a setting on or off.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuCheckboxItem(props: MenuCheckboxItemProps): JSX.Element {
  const ctx = useMenuRootContext()
  const filterCtx = useOptionalMenuFilterContext()
  const groupCtx = useOptionalMenuGroupContext()
  const id = createId(() => props.id, 'menu-checkbox-item')
  const [el, setEl] = createSignal<HTMLElement>()

  const disabled = createMemo(() => Boolean(props.disabled) || ctx.disabled())
  const nativeButton = createMemo(() => props.nativeButton ?? false)
  const highlighted = createMemo(() => ctx.highlightedItemId() === id())

  const [checked, setChecked] = createControllableValue<
    boolean,
    MenuCheckboxItemChangeEventDetails
  >({
    value: () => props.checked,
    defaultValue: () => props.defaultChecked ?? false,
    onChange(nextChecked, details) {
      props.onCheckedChange?.(nextChecked, details)
    },
  })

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
        disabled,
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

  const button = createButtonBehavior({
    disabled,
    nativeButton,
  })

  function handleActivate(event: MouseEvent) {
    if (untrack(disabled)) {
      return
    }
    const base = createChangeEventDetails(REASONS.itemPress, event)
    const details: MenuCheckboxItemChangeEventDetails = {
      ...base,
      cancel: base.cancel,
      allowPropagation: base.allowPropagation,
      get isCanceled() {
        return base.isCanceled
      },
      get isPropagationAllowed() {
        return base.isPropagationAllowed
      },
      preventUnmountOnClose() {},
    } as unknown as MenuCheckboxItemChangeEventDetails
    setChecked(!untrack(checked), details)
    if (!details.isCanceled && props.closeOnClick) {
      ctx.closeTree(REASONS.itemPress, event)
    }
  }

  function handlePointerMove(event: PointerEvent) {
    if (event.pointerType === 'touch' || !untrack(ctx.highlightItemOnHover) || untrack(disabled)) {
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
    if (!untrack(disabled) && !untrack(highlighted)) {
      ctx.highlightItemById(untrack(id), REASONS.none, event, false)
    }
  }

  const state = (): MenuCheckboxItemState => ({
    disabled: disabled(),
    highlighted: highlighted(),
    checked: checked(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'checked',
    'defaultChecked',
    'onCheckedChange',
    'disabled',
    'label',
    'id',
    'closeOnClick',
    'class',
    'style',
    'ref',
    'onClick',
    'onKeyDown',
    'onKeyUp',
    'onPointerMove',
    'onPointerLeave',
    'onFocus',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuCheckboxItemState) => JSX.Element)(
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
    <MenuCheckboxItemProvider value={{ checked, disabled, highlighted }}>
      <Render
        id={id()}
        role="menuitemcheckbox"
        tabindex={highlighted() && !ctx.virtualFocus() ? 0 : -1}
        hidden={!isVisible() ? true : undefined}
        aria-checked={checked() ? 'true' : 'false'}
        aria-disabled={disabled() ? 'true' : undefined}
        data-checked={checked() ? '' : undefined}
        data-unchecked={checked() ? undefined : ''}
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
          // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
          composeHandlers(props.onClick, (e: MouseEvent) => {
            button.handleClick(e, handleActivate)
          })(event as MouseEvent & { currentTarget: HTMLDivElement; target: Element })
        }}
        onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
        onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
        onPointerMove={composeHandlers(props.onPointerMove, handlePointerMove)}
        onPointerLeave={composeHandlers(props.onPointerLeave, handlePointerLeave)}
        onFocus={composeHandlers(props.onFocus, handleFocus)}
      />
    </MenuCheckboxItemProvider>
  )
}

export namespace MenuCheckboxItem {
  export type State = MenuCheckboxItemState
  export type Props = MenuCheckboxItemProps
  export type ChangeEventReason = MenuCheckboxItemChangeEventReason
  export type ChangeEventDetails = MenuCheckboxItemChangeEventDetails
}
