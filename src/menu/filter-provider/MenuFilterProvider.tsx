import type { JSX } from '@solidjs/web'

import { MenuFilterProviderContextProvider } from './MenuFilterProviderContext'
import type {
  MenuFilterProviderChangeEventDetails,
  MenuFilterProviderChangeEventReason,
  MenuFilterProviderOptions,
} from './MenuFilterProviderOptions'

export type { MenuFilterProviderChangeEventDetails, MenuFilterProviderChangeEventReason }

export interface MenuFilterProviderState {}

export interface MenuFilterProviderProps extends MenuFilterProviderOptions {
  /**
   * The `<Menu.Root>` or `<Menu.SubmenuRoot>` to make filterable.
   */
  children?: JSX.Element
}

/**
 * Enables filtering for the menu or submenu it wraps. Add `Menu.Input` to the popup and place
 * its items in `Menu.List`.
 * Wrap each searchable submenu in its own provider.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuFilterProvider(props: MenuFilterProviderProps): JSX.Element {
  return (
    <MenuFilterProviderContextProvider
      value={{
        options: () => ({
          filter: props.filter,
          value: props.value,
          defaultValue: props.defaultValue,
          onValueChange: props.onValueChange,
          autoHighlight: props.autoHighlight,
          locale: props.locale,
        }),
      }}
    >
      {props.children}
    </MenuFilterProviderContextProvider>
  )
}

export namespace MenuFilterProvider {
  export type State = MenuFilterProviderState
  export type Props = MenuFilterProviderProps
  export type ChangeEventReason = MenuFilterProviderChangeEventReason
  export type ChangeEventDetails = MenuFilterProviderChangeEventDetails
}
