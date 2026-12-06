import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE, createId } from '../../internals/utils'
import { useDialogContext } from '../root/DialogRootContext'

export interface DialogDescriptionState extends Record<string, unknown> {}

export interface DialogDescriptionProps extends BaseUIComponentProps<'p', DialogDescriptionState> {}

/**
 * A paragraph with additional information about the dialog.
 * Renders a `<p>` element.
 */
export function DialogDescription(props: DialogDescriptionProps): JSX.Element {
  const ctx = useDialogContext()
  const id = createId(() => props.id, 'dialog-description')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setDescriptionId(domId)
      }
      return () => {
        if (domId && untrack(ctx.descriptionId) === domId) {
          ctx.setDescriptionId(undefined)
        }
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  return (
    <Render
      defaultTag="p"
      render={props.render}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace DialogDescription {
  export type Props = DialogDescriptionProps
  export type State = DialogDescriptionState
}
