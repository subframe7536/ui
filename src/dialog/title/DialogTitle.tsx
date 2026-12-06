import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE, createId } from '../../internals/utils'
import { useDialogContext } from '../root/DialogRootContext'

export interface DialogTitleState extends Record<string, unknown> {}

export interface DialogTitleProps extends BaseUIComponentProps<'h2', DialogTitleState> {}

/**
 * A heading that labels the dialog.
 * Renders an `<h2>` element.
 */
export function DialogTitle(props: DialogTitleProps): JSX.Element {
  const ctx = useDialogContext()
  const id = createId(() => props.id, 'dialog-title')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setTitleId(domId)
      }
      return () => {
        if (domId && untrack(ctx.titleId) === domId) {
          ctx.setTitleId(undefined)
        }
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  return (
    <Render
      defaultTag="h2"
      render={props.render}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace DialogTitle {
  export type Props = DialogTitleProps
  export type State = DialogTitleState
}
