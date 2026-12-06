import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useToastRootContext } from '../root/ToastRootContext'
import { isRenderableNode } from '../utils/isRenderableNode'

export interface ToastTitleState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastTitleProps extends BaseUIComponentProps<'h2', ToastTitleState> {}

/**
 * A title that labels the toast.
 * Renders an `<h2>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastTitle(props: ToastTitleProps): JSX.Element {
  const rootCtx = useToastRootContext()
  const id = createId(() => props.id, 'toast-title')
  const [el, setEl] = createSignal<HTMLElement | null>(null)

  const resolvedChildren = () => props.children ?? rootCtx.toast().title
  const shouldRender = () => isRenderableNode(resolvedChildren())

  createEffect(
    () => [shouldRender(), el(), id(), props.render] as const,
    ([visible, node]) => {
      if (!visible || !node) {
        return
      }
      const domId = node.getAttribute('id') || undefined
      if (domId) {
        rootCtx.setTitleId(domId)
      }
      return () => {
        if (domId && untrack(rootCtx.titleId) === domId) {
          rootCtx.setTitleId(undefined)
        }
      }
    },
  )

  const state = (): ToastTitleState => ({
    type: rootCtx.toast().type,
  })

  const renderState: ToastTitleState = {
    get type() {
      return rootCtx.toast().type
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'id', 'children', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="h2"
        render={props.render}
        state={renderState}
        data-type={rootCtx.toast().type}
        {...rest}
        id={id()}
        ref={[props.ref, (node) => setEl(node as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {resolvedChildren()}
      </Render>
    </Show>
  )
}

export namespace ToastTitle {
  export type State = ToastTitleState
  export type Props = ToastTitleProps
}
