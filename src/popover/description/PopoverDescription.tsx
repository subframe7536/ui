import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverDescriptionState extends Record<string, unknown> {}

export interface PopoverDescriptionProps extends BaseUIComponentProps<
  'p',
  PopoverDescriptionState
> {}

/**
 * A paragraph with additional information about the popover.
 * Renders a `<p>` element.
 */
export function PopoverDescription(props: PopoverDescriptionProps): JSX.Element {
  const ctx = usePopoverContext()
  const id = createId(() => props.id, 'popover-description')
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

export namespace PopoverDescription {
  export type Props = PopoverDescriptionProps
  export type State = PopoverDescriptionState
}
