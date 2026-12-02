import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { SelectGroupProvider } from '../root/SelectRootContext'

export interface SelectGroupState extends Record<string, unknown> {}

export interface SelectGroupProps extends BaseUIComponentProps<'div', SelectGroupState> {}

/**
 * Groups related select items with the corresponding label.
 * Renders a `<div>` element.
 */
export function SelectGroup(props: SelectGroupProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectGroupState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
    <SelectGroupProvider value={{ labelId, setLabelId }}>
      <Render
        role="group"
        aria-labelledby={props['aria-labelledby'] ?? labelId()}
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </SelectGroupProvider>
  )
}

export namespace SelectGroup {
  export type Props = SelectGroupProps
  export type State = SelectGroupState
}
