import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useSelectItemContext } from '../root/SelectRootContext'

export interface SelectItemTextState extends Record<string, unknown> {}

export interface SelectItemTextProps extends BaseUIComponentProps<'div', SelectItemTextState> {}

/**
 * A text label of the select item.
 * Renders a `<div>` element.
 */
export function SelectItemText(props: SelectItemTextProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    itemCtx.setTextElement(node)
    if (node) {
      const text = node.textContent?.trim() ?? ''
      if (text) {
        itemCtx.setTextLabel(text)
      }
    }
    return () => {
      itemCtx.setTextElement(undefined)
    }
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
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
