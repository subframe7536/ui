import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { focusTrigger } from '../../internals/overlay/focus'
import { scrollIntoViewWithin } from '../../internals/overlay/scroll-into-view'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useSelectFilterPart } from '../filter-provider/SelectFilterProviderContext'
import { useSelectContext } from '../root/SelectRootContext'

const NO_FORM_ID = 'base-ui-filter-input-no-form'

export interface SelectInputState extends Record<string, unknown> {
  /**
   * Whether the input shows its focus ring.
   * Cleared when keyboard navigation highlights an item.
   */
  highlighted: boolean
}

export interface SelectInputProps extends Omit<
  BaseUIComponentProps<'input', SelectInputState>,
  'name' | 'form'
> {
  /**
   * Whether the input should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A search field that filters the select items.
 * Requires the select to be wrapped in `Select.FilterProvider`.
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Select](https://base-ui.com/react/components/select)
 */
export function SelectInput(props: SelectInputProps): JSX.Element {
  const filterCtx = useSelectFilterPart('Input')
  const ctx = useSelectContext()

  const id = createId(() => props.id, 'select-input')
  const [el, setEl] = createSignal<HTMLInputElement>()
  const [composingValue, setComposingValue] = createSignal<string | null>(null)
  let isComposing = false

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const highlighted = createMemo(
    () =>
      filterCtx.inputFocusVisible() &&
      (!filterCtx.keyboardModality() ||
        ctx.highlightedId() === undefined ||
        ctx.highlightedId() === null),
  )

  createEffect(el, (node) => {
    filterCtx.setInputElement(node)
    return () => {
      if (untrack(filterCtx.inputElement) === node) {
        filterCtx.setInputElement(undefined)
      }
    }
  })

  function commitValue(nextValue: string, nativeEvent: Event) {
    if (!untrack(ctx.open)) {
      return
    }
    const reason = nextValue === '' ? REASONS.inputClear : REASONS.inputChange
    filterCtx.onQueryChange(nextValue, createChangeEventDetails(reason, nativeEvent))
  }

  function findNextEnabledIndex(startIndex: number, step: 1 | -1, wrap: boolean): number {
    const list = untrack(ctx.items)
    if (list.length === 0) {
      return -1
    }
    if (wrap) {
      let idx = startIndex
      for (let tried = 0; tried < list.length; tried += 1) {
        idx = (idx + step + list.length) % list.length
        if (!list[idx]!.disabled()) {
          return idx
        }
      }
      return -1
    }
    for (let idx = startIndex + step; idx >= 0 && idx < list.length; idx += step) {
      if (!list[idx]!.disabled()) {
        return idx
      }
    }
    return -1
  }

  function highlightByIndex(index: number, event?: Event) {
    const list = untrack(ctx.items)
    const item = list[index]
    if (!item || item.disabled()) {
      return
    }
    ctx.setHighlightedId(item.id, REASONS.keyboard, event)
    const itemEl = item.element()
    const container = untrack(ctx.listElement) ?? untrack(ctx.popupElement)
    if (itemEl && container) {
      scrollIntoViewWithin(itemEl, container)
    }
  }

  const state = (): SelectInputState => ({
    highlighted: highlighted(),
  })

  const reactiveState: SelectInputState = {
    get highlighted() {
      return highlighted()
    },
  }

  const rest = omit(
    props,
    'render',
    'disabled',
    'class',
    'style',
    'ref',
    'id',
    'type',
    'onInput',
    'onChange',
    'onCompositionStart',
    'onCompositionEnd',
    'onKeyDown',
    'onPointerDown',
    'onMouseEnter',
    'onFocus',
    'onBlur',
  )

  const Render = (p: RenderElementProps<'input'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectInputState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <input {...(p as ElementPropsOf<'input'>)} />
  }

  return (
    <Render
      id={id()}
      type={props.type ?? 'text'}
      role="searchbox"
      inputmode="search"
      autocomplete="off"
      spellcheck={'false' as unknown as boolean}
      autocorrect="off"
      autocapitalize="none"
      disabled={disabled()}
      aria-controls={ctx.listId()}
      aria-activedescendant={ctx.highlightedId()}
      data-highlighted={highlighted() ? '' : undefined}
      value={composingValue() ?? filterCtx.query()}
      {...rest}
      name="search"
      form={NO_FORM_ID}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onCompositionStart={composeHandlers(props.onCompositionStart, (event) => {
        isComposing = true
        setComposingValue(event.currentTarget.value)
      })}
      onCompositionEnd={composeHandlers(props.onCompositionEnd, (event) => {
        if (!isComposing) {
          return
        }
        isComposing = false
        setComposingValue(null)
        commitValue(event.currentTarget.value, event)
      })}
      onInput={composeHandlers(
        props.onInput as JSX.EventHandlerUnion<HTMLInputElement, InputEvent> | undefined,
        (event) => {
          if (isComposing) {
            setComposingValue(event.currentTarget.value)
            return
          }
          commitValue(event.currentTarget.value, event)
        },
      )}
      onChange={composeHandlers(
        props.onChange as JSX.EventHandlerUnion<HTMLInputElement, Event> | undefined,
        (event) => {
          if (isComposing) {
            setComposingValue(event.currentTarget.value)
            return
          }
          if (event.currentTarget.value !== untrack(filterCtx.query)) {
            commitValue(event.currentTarget.value, event)
          }
        },
      )}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        filterCtx.setKeyboardModality(true)
        if (!untrack(ctx.open)) {
          return
        }
        if (event.isComposing || event.keyCode === 229) {
          return
        }

        const list = untrack(ctx.items)
        const currentId = untrack(ctx.highlightedId)
        const currentIndex = list.findIndex((item) => item.id === currentId)
        const hasValue = untrack(filterCtx.query) !== ''
        const shouldWrap = Boolean(untrack(filterCtx.autoHighlight))

        if (event.key === 'Tab') {
          if (event.shiftKey) {
            event.preventDefault()
            event.stopPropagation()
            const details = createChangeEventDetails(
              REASONS.focusOut,
              event,
              untrack(ctx.triggerElement),
            )
            ctx.setOpen(false, details)
            if (!details.isCanceled) {
              const trigger = untrack(ctx.triggerElement)
              if (trigger) {
                focusTrigger(trigger)
              }
            }
          }
          return
        }

        if (event.key === 'Enter') {
          event.preventDefault()
          event.stopPropagation()
          const active = list[currentIndex]
          if (active && !active.disabled() && !untrack(ctx.readOnly)) {
            const details = createChangeEventDetails(REASONS.itemPress, event, active.element())
            ctx.selectValue(active.value, details)
            if (!details.isCanceled && !untrack(ctx.multiple)) {
              ctx.setOpen(
                false,
                createChangeEventDetails(REASONS.itemPress, event, active.element()),
              )
            }
          }
          return
        }

        if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) {
          if (
            event.key.startsWith('Arrow') ||
            event.key === 'Home' ||
            event.key === 'End' ||
            event.key.length === 1
          ) {
            event.stopPropagation()
          }
          return
        }

        if (event.key === ' ') {
          if (!hasValue) {
            event.preventDefault()
            event.stopPropagation()
            const active = list[currentIndex]
            if (active && !active.disabled() && !untrack(ctx.readOnly)) {
              const details = createChangeEventDetails(REASONS.itemPress, event, active.element())
              ctx.selectValue(active.value, details)
              if (!details.isCanceled && !untrack(ctx.multiple)) {
                ctx.setOpen(
                  false,
                  createChangeEventDetails(REASONS.itemPress, event, active.element()),
                )
              }
            }
          } else {
            event.stopPropagation()
          }
          return
        }

        if (event.key.length === 1) {
          event.stopPropagation()
          return
        }

        if (event.key === 'Home' || event.key === 'End') {
          if (currentIndex >= 0 && !hasValue) {
            event.preventDefault()
            event.stopPropagation()
            if (event.key === 'Home') {
              const first = list.findIndex((item) => !item.disabled())
              if (first >= 0) {
                highlightByIndex(first)
              }
            } else {
              for (let i = list.length - 1; i >= 0; i -= 1) {
                if (!list[i]!.disabled()) {
                  highlightByIndex(i)
                  break
                }
              }
            }
          } else {
            event.stopPropagation()
          }
          return
        }

        if (event.key === 'ArrowDown') {
          event.preventDefault()
          event.stopPropagation()
          const next = findNextEnabledIndex(currentIndex, 1, shouldWrap)
          if (next >= 0) {
            highlightByIndex(next, event)
          } else if (!shouldWrap) {
            ctx.setHighlightedId(undefined, REASONS.keyboard, event)
          }
          return
        }

        if (event.key === 'ArrowUp') {
          event.preventDefault()
          event.stopPropagation()
          const start = currentIndex < 0 ? (shouldWrap ? 0 : list.length) : currentIndex
          const next = findNextEnabledIndex(start, -1, shouldWrap)
          if (next >= 0) {
            highlightByIndex(next, event)
          } else if (!shouldWrap) {
            ctx.setHighlightedId(undefined, REASONS.keyboard, event)
          }
          return
        }

        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          if (hasValue) {
            event.stopPropagation()
          }
        }
      })}
      onPointerDown={composeHandlers(props.onPointerDown, () => {
        filterCtx.setKeyboardModality(false)
      })}
      onMouseEnter={composeHandlers(props.onMouseEnter, (event) => {
        filterCtx.setKeyboardModality(false)
        if (untrack(ctx.open)) {
          event.currentTarget.focus({ preventScroll: true })
        }
      })}
      onFocus={composeHandlers(
        props.onFocus as JSX.EventHandlerUnion<HTMLInputElement, FocusEvent> | undefined,
        () => {
          filterCtx.setInputFocusVisible(true)
        },
      )}
      onBlur={composeHandlers(
        props.onBlur as JSX.EventHandlerUnion<HTMLInputElement, FocusEvent> | undefined,
        () => {
          filterCtx.setInputFocusVisible(false)
        },
      )}
    />
  )
}

export namespace SelectInput {
  export type Props = SelectInputProps
  export type State = SelectInputState
}
