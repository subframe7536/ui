import type { JSX } from '@solidjs/web'

import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { resolveMultipleLabels, resolveSelectedLabel } from '../root/utils/resolveValueLabel'

export interface ComboboxValueState {}

export interface ComboboxValueProps {
  /**
   * Accepts a function that returns a JSX element to format the selected value.
   * Treat the value as read-only: in `multiple` mode it may be a shared frozen array
   * when nothing is selected.
   */
  children?: JSX.Element | ((selectedValue: any) => JSX.Element)
  /**
   * The placeholder value to display when no value is selected.
   * This is overridden by `children` if specified, or by a null item's label in `items`.
   */
  placeholder?: JSX.Element
}

/**
 * The current value of the combobox.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxValue(props: ComboboxValueProps): JSX.Element {
  const ctx = useComboboxRootContext()

  const content = (): JSX.Element => {
    const childrenProp = props.children
    const selectedValue = ctx.selectedValue()

    if (typeof childrenProp === 'function') {
      return childrenProp(selectedValue)
    }
    if (childrenProp !== undefined && childrenProp !== null) {
      return childrenProp
    }
    if (
      !ctx.hasSelectedValue() &&
      props.placeholder !== undefined &&
      props.placeholder !== null &&
      !ctx.hasNullItemLabel()
    ) {
      return props.placeholder
    }
    if (ctx.multiple() && Array.isArray(selectedValue)) {
      return resolveMultipleLabels(
        selectedValue,
        ctx.storeItems(),
        ctx.itemToStringLabel(),
        ctx.isItemEqualToValue(),
      )
    }
    return resolveSelectedLabel(
      selectedValue,
      ctx.storeItems(),
      ctx.itemToStringLabel(),
      ctx.isItemEqualToValue(),
    )
  }

  return <>{content()}</>
}

export namespace ComboboxValue {
  export type State = ComboboxValueState
  export type Props = ComboboxValueProps
}
