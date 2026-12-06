import type { JSX } from '@solidjs/web'

import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { renderMenuItemIndicator } from '../utils/MenuItemIndicatorBase'

export interface MenuRadioItemIndicatorState extends Record<string, unknown> {
  /**
   * Whether the radio item is currently selected.
   */
  checked: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface MenuRadioItemIndicatorProps extends BaseUIComponentProps<
  'span',
  MenuRadioItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the radio item is inactive.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the radio item is selected.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuRadioItemIndicator(props: MenuRadioItemIndicatorProps): JSX.Element {
  return renderMenuItemIndicator('radio', props)
}

export namespace MenuRadioItemIndicator {
  export type Props = MenuRadioItemIndicatorProps
  export type State = MenuRadioItemIndicatorState
}
