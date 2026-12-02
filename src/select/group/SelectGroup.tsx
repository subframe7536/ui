import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { SelectGroupProvider } from '../root/SelectRootContext'

export interface SelectGroupState extends Record<string, unknown> {}

export interface SelectGroupProps extends BaseUIComponentProps<'div', SelectGroupState> {}

export function SelectGroup(props: SelectGroupProps): JSX.Element {
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: JSX.HTMLAttributes<HTMLDivElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, EMPTY_STATE)) : <div {...p} />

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
