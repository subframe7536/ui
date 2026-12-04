import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectValueState extends Record<string, unknown> {
  value: unknown
  placeholder: boolean
}

export interface SelectValueProps extends Omit<
  BaseUIComponentProps<'span', SelectValueState>,
  'children'
> {
  /**
   * Placeholder content displayed when no value is selected.
   */
  placeholder?: JSX.Element
  /**
   * Custom content or render function receiving the current selected value.
   */
  children?: JSX.Element | ((value: unknown) => JSX.Element)
}

/**
 * A text label of the currently selected item.
 * Renders a `<span>` element.
 */
export function SelectValue(props: SelectValueProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    ctx.setValueElement(node)
    return () => {
      if (untrack(ctx.valueElement) === node) {
        ctx.setValueElement(undefined)
      }
    }
  })

  const nullItemLabel = createMemo(() => {
    const current = ctx.value()
    if (current === null) {
      return ctx.getLabelForValue(null)
    }
    return undefined
  })

  const isPlaceholder = createMemo(() => !ctx.hasValue() && nullItemLabel() === undefined)

  const state = (): SelectValueState => ({
    value: ctx.value(),
    placeholder: isPlaceholder(),
  })

  const content = createMemo<JSX.Element>(() => {
    const current = ctx.value()
    if (typeof props.children === 'function') {
      return props.children(current)
    }
    if (props.children !== undefined) {
      return props.children
    }
    if (Array.isArray(current)) {
      if (current.length === 0) {
        return props.placeholder
      }
      const labels = current
        .map((entry) => ctx.getLabelForValue(entry))
        .filter((label) => label !== undefined && label !== null && label !== '')
      if (labels.every((label) => typeof label === 'string')) {
        return (labels as Array<string>).join(', ')
      }
      const nodes: Array<JSX.Element> = []
      labels.forEach((label, index) => {
        if (index > 0) {
          nodes.push(', ')
        }
        nodes.push(label)
      })
      return nodes
    }
    if (current === null) {
      const nullLabel = nullItemLabel()
      if (nullLabel !== undefined) {
        return nullLabel
      }
      return props.placeholder
    }
    if (isPlaceholder()) {
      return props.placeholder
    }
    return ctx.getLabelForValue(current)
  })

  const rest = omit(props, 'render', 'placeholder', 'children', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectValueState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Render
      data-placeholder={isPlaceholder() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      {content()}
    </Render>
  )
}

export namespace SelectValue {
  export type Props = SelectValueProps
  export type State = SelectValueState
}
