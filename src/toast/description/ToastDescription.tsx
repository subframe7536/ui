import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useToastRootContext } from '../root/ToastRootContext'
import { isRenderableNode } from '../utils/isRenderableNode'

export interface ToastDescriptionState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastDescriptionProps extends BaseUIComponentProps<'p', ToastDescriptionState> {}

/**
 * A description that describes the toast.
 * Can be used as the default message for the toast when no title is provided.
 * Renders a `<p>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastDescription(props: ToastDescriptionProps): JSX.Element {
  const rootCtx = useToastRootContext()
  const id = createId(() => props.id, 'toast-description')
  const [el, setEl] = createSignal<HTMLElement | null>(null)

  const resolvedChildren = () => props.children ?? rootCtx.toast().description
  const shouldRender = () => isRenderableNode(resolvedChildren())

  createEffect(
    () => [shouldRender(), el(), id(), props.render] as const,
    ([visible, node]) => {
      if (!visible || !node) {
        return
      }
      const domId = node.getAttribute('id') || undefined
      if (domId) {
        rootCtx.setDescriptionId(domId)
      }
      return () => {
        if (domId && untrack(rootCtx.descriptionId) === domId) {
          rootCtx.setDescriptionId(undefined)
        }
      }
    },
  )

  const state: ToastDescriptionState = {
    get type() {
      return rootCtx.toast().type
    },
  }

  const rest = omit(props, 'id', 'children', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="p"
        state={state}
        data-type={rootCtx.toast().type}
        {...rest}
        id={id()}
        ref={[props.ref, (node) => setEl(node as HTMLElement)]}
      >
        {resolvedChildren()}
      </Render>
    </Show>
  )
}

export namespace ToastDescription {
  export type State = ToastDescriptionState
  export type Props = ToastDescriptionProps
}
