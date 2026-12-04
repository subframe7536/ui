import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type {
  BaseUIChangeEventDetails,
  BaseUIHighlightEventDetails,
} from '../../internals/event-details'
import type { ItemEqualityComparer } from '../../internals/item-equality'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import type {
  TransitionStatusController,
  TransitionStatus,
} from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'

import type { ComboboxReason } from './utils/constants'
import type { Group } from './utils/resolveValueLabel'

export type ComboboxSelectionMode = 'single' | 'multiple' | 'none'

export type ComboboxAutoCompleteMode = 'list' | 'both' | 'inline' | 'none'

export type ComboboxChangeEventReason =
  | 'trigger-press'
  | 'outside-press'
  | 'item-press'
  | 'escape-key'
  | 'list-navigation'
  | 'focus-out'
  | 'input-change'
  | 'input-clear'
  | 'clear-press'
  | 'chip-remove-press'
  | 'input-press'
  | 'focus'
  | 'none'

export type ComboboxChangeEventDetails = BaseUIChangeEventDetails<ComboboxChangeEventReason>

export type ComboboxOpenChangeEventDetails = ComboboxChangeEventDetails & {
  /** Prevents the popup from unmounting until the `unmount` action is called. */
  preventUnmountOnClose: () => void
}

export type ComboboxHighlightEventReason = 'keyboard' | 'pointer' | 'none'

export type ComboboxHighlightEventDetails = BaseUIHighlightEventDetails<
  ComboboxHighlightEventReason,
  { index: number }
>

export interface ComboboxRegisteredItem {
  id: string
  value: any
  disabled: Accessor<boolean>
  element: Accessor<HTMLElement | undefined>
  index: Accessor<number | undefined>
  onClick?: (event: MouseEvent) => void
}

export interface ComboboxRootContextValue {
  id: Accessor<string>
  listId: Accessor<string>
  setListId: (id: string) => void
  popupId: Accessor<string>
  setPopupId: (id: string) => void
  labelId: Accessor<string | undefined>
  setLabelId: (id: string | undefined) => void
  selectionMode: Accessor<ComboboxSelectionMode>
  multiple: Accessor<boolean>
  open: Accessor<boolean>
  mounted: Accessor<boolean>
  transitionStatus: Accessor<TransitionStatus>
  transition: TransitionStatusController
  setOpen: (nextOpen: boolean, eventDetails: ComboboxChangeEventDetails) => void
  selectedValue: Accessor<any>
  setSelectedValue: (nextValue: any, eventDetails: ComboboxChangeEventDetails) => void
  hasSelectedValue: Accessor<boolean>
  inputValue: Accessor<string>
  setInputValue: (nextValue: string, eventDetails: ComboboxChangeEventDetails) => void
  disabled: Accessor<boolean>
  readOnly: Accessor<boolean>
  required: Accessor<boolean>
  name: Accessor<string | undefined>
  form: Accessor<string | undefined>
  grid: Accessor<boolean>
  virtualized: Accessor<boolean>
  inline: Accessor<boolean>
  modal: Accessor<boolean>
  openOnInputClick: Accessor<boolean>
  autoHighlight: Accessor<false | 'input-change' | 'always'>
  keepHighlight: Accessor<boolean>
  highlightItemOnHover: Accessor<boolean>
  loopFocus: Accessor<boolean>
  autoComplete: Accessor<ComboboxAutoCompleteMode>
  formAutoComplete: Accessor<string | undefined>
  fillInputOnItemPress: Accessor<boolean>
  submitOnItemClick: Accessor<boolean>
  itemToStringLabel: Accessor<((itemValue: any) => string) | undefined>
  itemToStringValue: Accessor<((itemValue: any) => string) | undefined>
  isItemEqualToValue: Accessor<ItemEqualityComparer>
  isValueSelected: (value: any) => boolean
  hasNullItemLabel: Accessor<boolean>
  hasSelectionChips: Accessor<boolean>
  // Active / highlighted item management
  activeIndex: Accessor<number | null>
  highlightedId: Accessor<string | undefined>
  setActiveIndex: (
    index: number | null,
    reason?: ComboboxHighlightEventReason,
    event?: Event,
  ) => void
  // Registered DOM items (in DOM/list order)
  items: Accessor<Array<ComboboxRegisteredItem>>
  registerItem: (item: ComboboxRegisteredItem) => () => void
  handleSelection: (
    itemValue: any,
    event: MouseEvent | PointerEvent | KeyboardEvent,
    reason?: ComboboxReason,
  ) => void
  requestSubmit: () => void
  // DOM elements
  inputElement: Accessor<HTMLInputElement | undefined>
  setInputElement: (el: HTMLInputElement | undefined) => void
  inputGroupElement: Accessor<HTMLElement | undefined>
  setInputGroupElement: (el: HTMLElement | undefined) => void
  triggerElement: Accessor<HTMLElement | undefined>
  setTriggerElement: (el: HTMLElement | undefined) => void
  chipsElement: Accessor<HTMLElement | undefined>
  setChipsElement: (el: HTMLElement | undefined) => void
  positionerElement: Accessor<HTMLElement | undefined>
  setPositionerElement: (el: HTMLElement | undefined) => void
  popupElement: Accessor<HTMLElement | undefined>
  setPopupElement: (el: HTMLElement | undefined) => void
  listElement: Accessor<HTMLElement | undefined>
  setListElement: (el: HTMLElement | undefined) => void
  clearElement: Accessor<HTMLButtonElement | undefined>
  setClearElement: (el: HTMLButtonElement | undefined) => void
  inputInsidePopup: Accessor<boolean>
  setInputInsidePopup: (inside: boolean) => void
  // Positioning state
  side: Accessor<Side>
  setSide: (side: Side) => void
  align: Accessor<Align>
  setAlign: (align: Align) => void
  anchorHidden: Accessor<boolean>
  setAnchorHidden: (hidden: boolean) => void
  instantType: Accessor<'click' | 'dismiss' | undefined>
  setInstantType: (type: 'click' | 'dismiss' | undefined) => void
  // Overlay layer entry for nested overlays & Escape/outside-press
  layerEntry: OverlayStackEntry
  // Track whether input is currently focused (for Field integration & data-focused)
  inputFocused: Accessor<boolean>
  setInputFocused: (focused: boolean) => void
  // Store items (for ComboboxValue label resolution when items are not projected)
  storeItems: Accessor<ReadonlyArray<any> | ReadonlyArray<Group<any>> | undefined>
  // Selection event ref for keyboard Enter -> item.click() attribution
  selectionEventRef: { current: MouseEvent | PointerEvent | KeyboardEvent | null }
  // Clear selection / input helper
  handleClear: (event: MouseEvent | KeyboardEvent) => void
  // Navigation helpers
  navigateList: (direction: 'next' | 'prev' | 'first' | 'last', event: KeyboardEvent) => void
}

export const [ComboboxRootContextProvider, useComboboxRootContext, useOptionalComboboxRootContext] =
  createContextProvider<ComboboxRootContextValue>('ComboboxRoot')

export interface ComboboxDerivedItemsContextValue {
  filteredItems: Accessor<ReadonlyArray<any> | ReadonlyArray<Group<any>>>
  flatFilteredValues: Accessor<ReadonlyArray<any>>
  items: Accessor<ReadonlyArray<any> | ReadonlyArray<Group<any>> | undefined>
  hasItems: Accessor<boolean>
  isGrouped: Accessor<boolean>
}

export const [
  ComboboxDerivedItemsContextProvider,
  useComboboxDerivedItemsContext,
  useOptionalComboboxDerivedItemsContext,
] = createContextProvider<ComboboxDerivedItemsContextValue>('ComboboxDerivedItems')

export const [
  ComboboxInputValueContextProvider,
  useComboboxInputValueContext,
  useOptionalComboboxInputValueContext,
] = createContextProvider<Accessor<string>>('ComboboxInputValue')

export const [
  ComboboxHasItemsContextProvider,
  useComboboxHasItemsContext,
  useOptionalComboboxHasItemsContext,
] = createContextProvider<Accessor<boolean>>('ComboboxHasItems')
