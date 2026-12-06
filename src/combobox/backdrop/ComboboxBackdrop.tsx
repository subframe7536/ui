import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxBackdropState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface ComboboxBackdropProps extends BaseUIComponentProps<'div', ComboboxBackdropState> {}

/**
 * An overlay displayed beneath the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxBackdrop(props: ComboboxBackdropProps): JSX.Element {
  const ctx = useComboboxRootContext()

  const state: ComboboxBackdropState = {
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
      hidden={!ctx.mounted()}
      {...ctx.transition.dataAttrs}
      {...props}
      baseStyle={{ 'user-select': 'none', '-webkit-user-select': 'none' }}
    />
  )
}

export namespace ComboboxBackdrop {
  export type State = ComboboxBackdropState
  export type Props = ComboboxBackdropProps
}
