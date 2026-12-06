import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  const rest = omit(props, 'ref')

  return <Render defaultTag="div" {...rest} ref={[props.ref, (node) => setEl(node)]} />
}

export namespace SelectItemText {
  export type Props = SelectItemTextProps
  export type State = SelectItemTextState
}
