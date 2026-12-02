import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { useSelectItemContext } from '../root/SelectRootContext'

export interface SelectItemTextState extends Record<string, unknown> {}

export interface SelectItemTextProps extends BaseUIComponentProps<'div', SelectItemTextState> {}

export function SelectItemText(props: SelectItemTextProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    const text = node.textContent?.trim() ?? ''
    if (text) {
      itemCtx.setTextLabel(text)
    }
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: JSX.HTMLAttributes<HTMLDivElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, EMPTY_STATE)) : <div {...p} />

  return (
    <Render
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace SelectItemText {
  export type Props = SelectItemTextProps
  export type State = SelectItemTextState
}
