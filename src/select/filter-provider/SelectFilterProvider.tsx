import type { JSX } from '@solidjs/web'

import { SelectFilterProviderContextProvider } from './SelectFilterProviderContext'
import type {
  SelectFilterProviderChangeEventDetails,
  SelectFilterProviderChangeEventReason,
  SelectFilterProviderOptions,
} from './SelectFilterProviderContext'

export type {
  SelectFilterProviderChangeEventDetails,
  SelectFilterProviderChangeEventReason,
  SelectFilterProviderOptions,
}

export interface SelectFilterProviderState {}

export interface SelectFilterProviderProps extends SelectFilterProviderOptions {
  /**
   * The `<Select.Root>` to make filterable.
   */
  children?: JSX.Element
}

/**
 * Enables filtering for the select it wraps. Add `Select.Input` to the popup and place its items
 * in `Select.List`.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Select](https://base-ui.com/react/components/select)
 */
export function SelectFilterProvider(props: SelectFilterProviderProps): JSX.Element {
  return (
    <SelectFilterProviderContextProvider
      value={{
        config: {
          filter: () => props.filter,
          autoHighlight: () => props.autoHighlight ?? false,
          locale: () => props.locale,
          value: () => props.value,
          defaultValue: () => props.defaultValue,
          onValueChange: () => props.onValueChange,
        },
      }}
    >
      {props.children}
    </SelectFilterProviderContextProvider>
  )
}

export namespace SelectFilterProvider {
  export type State = SelectFilterProviderState
  export type Props = SelectFilterProviderProps
  export type ChangeEventReason = SelectFilterProviderChangeEventReason
  export type ChangeEventDetails = SelectFilterProviderChangeEventDetails
}
