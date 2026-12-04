import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { MenuFilterProviderChangeEventDetails } from '../filter-provider/MenuFilterProviderOptions'

export interface MenuFilterItemRegistration {
  id: string
  getText: () => string
  groupId?: string | undefined
}

export interface MenuFilterContextValue {
  query: Accessor<string>
  setQuery: (nextValue: string, eventDetails: MenuFilterProviderChangeEventDetails) => void
  autoHighlight: Accessor<boolean | 'always'>
  inputFocusVisible: Accessor<boolean>
  setInputFocusVisible: (visible: boolean) => void
  keyboardModality: Accessor<boolean>
  setKeyboardModality: (value: boolean) => void
  focusOwnerElement: Accessor<HTMLInputElement | undefined>
  setFocusOwnerElement: (el: HTMLInputElement | undefined) => void
  matchesItem: (text: string) => boolean
  registerFilterItem: (entry: MenuFilterItemRegistration) => () => void
  hasVisibleItems: Accessor<boolean>
  hasVisibleItemsInGroup: (groupId: string) => boolean
  isFilteringDisabled: Accessor<boolean>
}

const [MenuFilterContextProvider, useMenuFilterContext, useOptionalMenuFilterContext] =
  createContextProvider<MenuFilterContextValue | null>(
    'Base UI: MenuFilterContext is missing. Wrap the menu root in <Menu.FilterProvider>.',
  )

export function useMenuFilterPart(partName: string): MenuFilterContextValue {
  const ctx = useOptionalMenuFilterContext()
  if (!ctx) {
    throw new Error(
      `Base UI: <Menu.${partName}> requires the menu to be wrapped in <Menu.FilterProvider>.`,
    )
  }
  return ctx
}

export { MenuFilterContextProvider, useMenuFilterContext, useOptionalMenuFilterContext }
