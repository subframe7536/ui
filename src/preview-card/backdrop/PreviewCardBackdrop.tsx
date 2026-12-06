import type { JSX } from '@solidjs/web'

import { FloatingBackdrop } from '../../internals/overlay/positioner'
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

  const state: PreviewCardBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  return (
    <FloatingBackdrop
      mounted={ctx.mounted}
      transition={ctx.transition}
      pointerEventsNone={() => true}
      state={state}
      backdropProps={props}
    />
  )
}

export namespace PreviewCardBackdrop {
  export type State = PreviewCardBackdropState
  export type Props = PreviewCardBackdropProps
}
