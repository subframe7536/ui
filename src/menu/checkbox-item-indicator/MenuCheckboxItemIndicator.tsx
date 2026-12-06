import type { JSX } from '@solidjs/web'

import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { renderMenuItemIndicator } from '../utils/MenuItemIndicatorBase'

export interface MenuCheckboxItemIndicatorState extends Record<string, unknown> {
  /**
   * Whether the checkbox item is currently ticked.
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

export interface MenuCheckboxItemIndicatorProps extends BaseUIComponentProps<
  'span',
  MenuCheckboxItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the checkbox item is not checked.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the checkbox item is ticked.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuCheckboxItemIndicator(props: MenuCheckboxItemIndicatorProps): JSX.Element {
  return renderMenuItemIndicator('checkbox', props)
}

export namespace MenuCheckboxItemIndicator {
  export type Props = MenuCheckboxItemIndicatorProps
  export type State = MenuCheckboxItemIndicatorState
}
