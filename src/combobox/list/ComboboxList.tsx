import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack, Show } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { ComboboxCollection } from '../collection/ComboboxCollection'
import { useComboboxPositionerContext } from '../positioner/ComboboxPositionerContext'
import { useComboboxDerivedItemsContext, useComboboxRootContext } from '../root/ComboboxRootContext'
import { clickHighlightedItem } from '../utils/parts'

export interface ComboboxListState extends Record<string, unknown> {
  /**
   * Whether the list is empty.
   */
  empty: boolean
}

export interface ComboboxListProps extends Omit<
  BaseUIComponentProps<'div', ComboboxListState>,
  'children'
> {
  children?: JSX.Element | ((item: any, index: number) => JSX.Element)
}

/**
 * A list container for the items.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxList(props: ComboboxListProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const hasPositionerContext = Boolean(useComboboxPositionerContext(true))
  const derived = useComboboxDerivedItemsContext()

  const [el, setEl] = createSignal<HTMLElement>()
  const empty = createMemo(() => derived.filteredItems().length === 0)

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setListId(id)
      }
    },
  )

  createEffect(el, (node) => {
    ctx.setListElement(node)
    if (!hasPositionerContext) {
      ctx.setPositionerElement(node)
    }
    return () => {
      if (untrack(ctx.listElement) === node) {
        ctx.setListElement(undefined)
      }
      if (!hasPositionerContext && untrack(ctx.positionerElement) === node) {
        ctx.setPositionerElement(undefined)
      }
    }
  })

  const state = (): ComboboxListState => ({
    empty: empty(),
  })

  const rest = omit(
    props,
    'render',
    'id',
    'children',
    'class',
    'style',
    'ref',
    'onKeyDown',
    'onMouseLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxListState) => JSX.Element)(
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
      id={props.id ?? ctx.listId()}
      role={ctx.grid() ? 'grid' : 'listbox'}
      tabindex={props.tabindex ?? -1}
      aria-multiselectable={ctx.multiple() ? 'true' : undefined}
      aria-readonly={!ctx.grid() && ctx.readOnly() ? 'true' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseLeave={composeHandlers(props.onMouseLeave, (event) => {
        if (!untrack(ctx.keepHighlight) && untrack(ctx.autoHighlight) !== 'always') {
          ctx.setActiveIndex(null, 'pointer', event)
        }
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (untrack(ctx.disabled) || untrack(ctx.readOnly)) {
          return
        }
        if (event.key === 'Enter') {
          const activeIdx = untrack(ctx.activeIndex)
          if (activeIdx === undefined || activeIdx === null) {
            return
          }
          event.preventDefault()
          event.stopPropagation()
          clickHighlightedItem(ctx, activeIdx, event)
        }
      })}
    >
      <Show
        when={typeof props.children === 'function' && props.children.length > 0}
        fallback={props.children as JSX.Element}
      >
        <ComboboxCollection>
          {props.children as (item: any, index: number) => JSX.Element}
        </ComboboxCollection>
      </Show>
    </Render>
  )
}

export namespace ComboboxList {
  export type State = ComboboxListState
  export type Props = ComboboxListProps
}
