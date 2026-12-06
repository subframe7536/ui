import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { useComboboxRowContext } from '../row/ComboboxRowContext'

import { ComboboxItemContextProvider } from './ComboboxItemContext'

export interface ComboboxItemState extends Record<string, unknown> {
  /**
   * Whether the item should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the item is selected.
   */
  selected: boolean
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
}

export interface ComboboxItemProps
  extends NativeButtonProps, Omit<BaseUIComponentProps<'div', ComboboxItemState>, 'id'> {
  /**
   * A unique value that identifies this item.
   * @default null
   */
  value?: any
  /**
   * The index of the item in the list. Improves performance when specified.
   */
  index?: number | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * An individual item in the list.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxItem(props: ComboboxItemProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const isRow = useComboboxRowContext()
  const id = createId(undefined, 'combobox-item')
  const [el, setEl] = createSignal<HTMLElement>()

  const itemValue = () => (props.value !== undefined ? props.value : null)
  const disabled = () => ctx.disabled() || Boolean(props.disabled)
  const selected = createMemo(() => ctx.isValueSelected(itemValue()))
  const highlighted = createMemo(() => ctx.highlightedId() === id())

  createEffect(
    () => ({ node: el(), val: itemValue() }),
    ({ node, val }) => {
      if (!node) {
        return
      }
      return ctx.registerItem({
        id: untrack(id),
        value: val,
        disabled,
        element: el,
        index: () => props.index,
      })
    },
  )

  const state = (): ComboboxItemState => ({
    disabled: disabled(),
    selected: selected(),
    highlighted: highlighted(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'value',
    'index',
    'disabled',
    'class',
    'style',
    'ref',
    'onClick',
    'onMouseDown',
    'onMouseMove',
    'onPointerMove',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxItemState) => JSX.Element)(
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
    <ComboboxItemContextProvider value={{ selected, highlighted, disabled }}>
      <Render
        id={id()}
        role={isRow ? 'gridcell' : 'option'}
        tabindex={highlighted() ? 0 : -1}
        aria-selected={ctx.selectionMode() !== 'none' ? (selected() ? 'true' : 'false') : undefined}
        aria-disabled={disabled() ? 'true' : undefined}
        data-selected={ctx.selectionMode() !== 'none' && selected() ? '' : undefined}
        data-highlighted={highlighted() ? '' : undefined}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onMouseDown={composeHandlers(props.onMouseDown, (event) => {
          // Keep focus on the input when clicking items
          event.preventDefault()
        })}
        onMouseMove={composeHandlers(props.onMouseMove, (event) => {
          if (untrack(disabled) || !untrack(ctx.highlightItemOnHover) || untrack(highlighted)) {
            return
          }
          const currentId = untrack(id)
          const idx = untrack(ctx.items).findIndex((item) => item.id === currentId)
          if (idx >= 0 && untrack(ctx.activeIndex) !== idx) {
            ctx.setActiveIndex(idx, 'pointer', event)
          }
        })}
        onClick={composeHandlers(props.onClick, (event) => {
          if (untrack(disabled) || untrack(ctx.readOnly)) {
            return
          }
          const originatingEvent = ctx.selectionEventRef.current ?? event
          ctx.handleSelection(untrack(itemValue), originatingEvent, 'item-press')
        })}
      />
    </ComboboxItemContextProvider>
  )
}

export namespace ComboboxItem {
  export type State = ComboboxItemState
  export type Props = ComboboxItemProps
}
