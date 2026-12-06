import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'

export interface PreviewCardBackdropState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PreviewCardBackdropProps extends BaseUIComponentProps<
  'div',
  PreviewCardBackdropState
> {}

/**
 * A presentational overlay displayed beneath the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardBackdrop(props: PreviewCardBackdropProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const rest = omit(props, 'ref')

  const state: PreviewCardBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  return (
    <Render
      defaultTag="div"
      state={state}
      role="presentation"
      hidden={!ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      baseStyle={{ 'pointer-events': 'none', 'user-select': 'none', '-webkit-user-select': 'none' }}
    />
  )
}

export namespace PreviewCardBackdrop {
  export type State = PreviewCardBackdropState
  export type Props = PreviewCardBackdropProps
}
