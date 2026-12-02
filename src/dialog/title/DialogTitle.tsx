import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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

  createEffect(id, (resolvedId) => {
    ctx.setTitleId(resolvedId)
    return () => {
      ctx.setTitleId(undefined)
    }
  })

  const rest = omit(props, 'render', 'class', 'style', 'id')

  const Render = (p: RenderElementProps<'h2'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DialogTitleState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <h2 {...(p as ElementPropsOf<'h2'>)} />
  }

  return (
    <Render
      {...rest}
      id={id()}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace DialogTitle {
  export type Props = DialogTitleProps
  export type State = DialogTitleState
}
