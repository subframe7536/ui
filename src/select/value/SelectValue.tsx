import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectValueState extends Record<string, unknown> {
  value: unknown
  placeholder: boolean
}

export interface SelectValueProps
  extends Omit<BaseUIComponentProps<'span', SelectValueState>, 'children'> {
  placeholder?: JSX.Element
  children?: JSX.Element | ((value: unknown) => JSX.Element)
}

export function SelectValue(props: SelectValueProps): JSX.Element {
  const ctx = useSelectContext()

  const isPlaceholder = createMemo(() => !ctx.hasValue())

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
    if (isPlaceholder()) {
      return props.placeholder
    }
    if (Array.isArray(current)) {
      return current
        .map((entry) => ctx.getLabelForValue(entry))
        .filter((label): label is string => Boolean(label))
        .join(', ')
    }
    return ctx.getLabelForValue(current)
  })

  const rest = omit(props, 'render', 'placeholder', 'children', 'class', 'style')

  const Render = (p: JSX.HTMLAttributes<HTMLSpanElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, state())) : <span {...p} />

  return (
    <Render
      data-placeholder={isPlaceholder() ? '' : undefined}
      {...rest}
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
