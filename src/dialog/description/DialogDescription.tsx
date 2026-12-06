import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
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

  const rest = omit(props, 'id', 'ref')

  return <Render defaultTag="p" {...rest} id={id()} ref={[props.ref, (node) => setEl(node)]} />
}

export namespace DialogDescription {
  export type Props = DialogDescriptionProps
  export type State = DialogDescriptionState
}
