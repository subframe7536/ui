import type { JSX } from '@solidjs/web'
import { createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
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

  const state = createMemo<SelectValueState>(() => ({
    value: ctx.value(),
    placeholder: isPlaceholder(),
  }))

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

  const userProps = omit(props, 'placeholder', 'children')

  return renderBaseUIElement({
    defaultTag: 'span',
    userProps,
    state,
    dataAttrs: {
      get 'data-placeholder'() {
        return isPlaceholder() ? '' : undefined
      },
    },
    internalProps: {
      get children() {
        return content()
      },
    },
  })
}

export namespace SelectValue {
  export type Props = SelectValueProps
  export type State = SelectValueState
}
