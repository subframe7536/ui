import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { TabsTabRegistration } from '../root/TabsRootContext'

export interface TabsListContextValue {
  /**
   * Whether to automatically change the active tab on arrow key focus.
   */
  activateOnFocus: Accessor<boolean>
  /**
   * Registers a listener invoked when the tab list or any tab resizes.
   */
  registerIndicatorUpdateListener: (listener: () => void) => () => void
  /**
   * Registers a tab element to be observed by the shared ResizeObserver.
   */
  registerTabResizeObserverElement: (element: HTMLElement) => () => void
  /**
   * The rendered TabsList DOM element.
   */
  tabsListElement: Accessor<HTMLDivElement | null>
  /**
   * Registers a tab in both the composite roving-focus collection and the root tab collection.
   */
  registerCompositeItem: (item: TabsTabRegistration) => () => void
  /**
   * Computes the roving tabindex (`0` or `-1`) for a registered tab.
   */
  getItemTabIndex: (item: TabsTabRegistration) => 0 | -1
  /**
   * The currently highlighted (roving-focus) tab index.
   */
  activeIndex: Accessor<number>
  /**
   * Updates the highlighted (roving-focus) tab index.
   */
  setActiveIndex: (index: number) => void
  /**
   * DOM-ordered registered composite tab items.
   */
  compositeItems: Accessor<Array<TabsTabRegistration>>
}

export const [TabsListContextProvider, useTabsListContext, useOptionalTabsListContext] =
  createContextProvider<TabsListContextValue>('TabsList')

export const TabsListContext = TabsListContextProvider
