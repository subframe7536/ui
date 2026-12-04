import type { JSX } from '@solidjs/web'

import { useComboboxInputValueContext } from '../../combobox/root/ComboboxRootContext'

export interface AutocompleteValueState {}

export interface AutocompleteValueProps {
  children?: JSX.Element | ((value: string) => JSX.Element)
}

/**
 * The current value of the autocomplete.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete)
 */
export function AutocompleteValue(props: AutocompleteValueProps): JSX.Element {
  const inputValue = useComboboxInputValueContext()

  const content = (): JSX.Element => {
    const children = props.children
    if (typeof children === 'function') {
      return children(String(inputValue()))
    }
    if (children !== undefined && children !== null) {
      return children
    }
    return inputValue()
  }

  return <>{content()}</>
}

export namespace AutocompleteValue {
  export type State = AutocompleteValueState
  export type Props = AutocompleteValueProps
}
