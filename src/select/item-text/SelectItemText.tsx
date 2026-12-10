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
    let currentNode: HTMLElement | undefined
    onCleanup(() => {
      if (currentNode) {
        currentNode = undefined
        itemCtx.setTextElement(undefined)
      }
    })
    bindRef = (node: HTMLElement) => {
      currentNode = node
      itemCtx.setTextElement(node)
    }
  } else {
    const [el, setEl] = createSignal<HTMLElement>()

    createEffect(el, (node) => {
      if (!node) {
        itemCtx.setTextElement(undefined)
        itemCtx.setTextLabel('')
        return
      }
      itemCtx.setTextElement(node)
      itemCtx.setTextLabel(node.textContent?.trim() ?? '')
      return () => {
        itemCtx.setTextElement(undefined)
        itemCtx.setTextLabel('')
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
