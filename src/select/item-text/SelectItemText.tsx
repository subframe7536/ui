import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useOptionalSelectContext, useSelectItemContext } from '../root/SelectRootContext'

export interface SelectItemTextState extends Record<string, unknown> {}

export interface SelectItemTextProps extends BaseUIComponentProps<'div', SelectItemTextState> {}

/**
 * A text label of the select item.
 * Renders a `<div>` element.
 */
export function SelectItemText(props: SelectItemTextProps): JSX.Element {
  const selectCtx = useOptionalSelectContext()
  const itemCtx = useSelectItemContext()
  const rest = omit(props, 'ref')
  let bindRef: (node: HTMLElement) => void

  if (!selectCtx?.filter) {
    let attachedNode: HTMLElement | undefined
    bindRef = (node: HTMLElement) => {
      attachedNode = node
      itemCtx.setTextElement(node)
    }
    onCleanup(() => {
      if (attachedNode) {
        itemCtx.setTextElement(undefined)
        attachedNode = undefined
      }
    })
  } else {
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

    bindRef = (node: HTMLElement) => setEl(node)
  }

  return <Render defaultTag="div" {...rest} ref={[props.ref, bindRef]} />
}

export namespace SelectItemText {
  export type State = SelectItemTextState
  export type Props = SelectItemTextProps
}
