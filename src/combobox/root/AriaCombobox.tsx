import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, For, onCleanup, Show, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import { useFieldRootContext } from '../../internals/field-root-context'
import { getFilter } from '../../internals/filter'
import { useFormContext } from '../../internals/form-context'
import { createFormResetListener } from '../../internals/form-reset'
import { HiddenInput } from '../../internals/hidden-input'
import {
  compareItemEquality,
  defaultItemEquality,
  isSelectedValueDirty,
  itemHasValue,
  removeItem,
  selectedValueIncludes,
  stringifyAsLabel,
  stringifyAsValue,
} from '../../internals/item-equality'
import type { ItemEqualityComparer } from '../../internals/item-equality'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { scrollIntoViewWithin } from '../../internals/overlay/scroll-into-view'
import { createTransitionStatus } from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import { findCollectionItem } from '../items/itemCollection'
import type { ComboboxItemCollection, ItemCollection } from '../items/itemCollection'

import {
  ComboboxDerivedItemsContextProvider,
  ComboboxHasItemsContextProvider,
  ComboboxInputValueContextProvider,
  ComboboxRootContextProvider,
} from './ComboboxRootContext'
import type {
  ComboboxAutoCompleteMode,
  ComboboxChangeEventDetails,
  ComboboxChangeEventReason,
  ComboboxHighlightEventDetails,
  ComboboxHighlightEventReason,
  ComboboxOpenChangeEventDetails,
  ComboboxRegisteredItem,
  ComboboxRootContextValue,
  ComboboxSelectionMode,
} from './ComboboxRootContext'
import { createCollatorItemFilter, getComboboxPopupId } from './utils'
import type { FilterItemToString } from './utils'
import type { ComboboxReason } from './utils/constants'
import { flattenLeafItems, isGroupedItems } from './utils/resolveValueLabel'
import type { Group } from './utils/resolveValueLabel'

const EMPTY_ARRAY: ReadonlyArray<any> = Object.freeze([])

export interface AriaComboboxState {}

export interface AriaComboboxActions {
  /**
   * Ends the closing phase of the combobox after an externally controlled closing animation finishes.
   */
  unmount: () => void
  /**
   * Closes the combobox imperatively when called.
   */
  close: () => void
}

export type AriaComboboxChangeEventReason = ComboboxChangeEventReason
export type AriaComboboxChangeEventDetails = ComboboxChangeEventDetails
export type AriaComboboxOpenChangeEventDetails = ComboboxOpenChangeEventDetails
export type AriaComboboxHighlightEventReason = ComboboxHighlightEventReason
export type AriaComboboxHighlightEventDetails = ComboboxHighlightEventDetails

type ModeValue<Value, Mode extends ComboboxSelectionMode> = Mode extends 'multiple'
  ? ReadonlyArray<Value>
  : Mode extends 'single'
    ? Value | null
    : never

export interface AriaComboboxProps<
  Value = any,
  Mode extends ComboboxSelectionMode = 'none',
  Item = Value,
> {
  children?: JSX.Element
  /**
   * The id of the combobox root / input.
   */
  id?: string | undefined
  /**
   * Whether the popup is currently open.
   */
  open?: boolean | undefined
  /**
   * Whether the popup is initially open.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Event handler called when the popup is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: AriaComboboxOpenChangeEventDetails) => void)
    | undefined
  /**
   * Event handler called after any animations complete when the popup is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * A ref to imperative actions (`unmount`, `close`).
   */
  actionsRef?:
    | { current: AriaComboboxActions | null }
    | ((actions: AriaComboboxActions) => void)
    | undefined
  /**
   * The selection mode of the combobox.
   */
  selectionMode: Mode
  /**
   * The controlled selected value.
   */
  selectedValue?: ModeValue<Value, Mode> | undefined
  /**
   * The uncontrolled default selected value.
   */
  defaultSelectedValue?: ModeValue<Value, Mode> | undefined
  /**
   * Event handler called when the selected value changes.
   */
  onSelectedValueChange?:
    | ((value: any, eventDetails: AriaComboboxChangeEventDetails) => void)
    | undefined
  /**
   * The controlled input value.
   */
  inputValue?: string | undefined
  /**
   * The uncontrolled default input value.
   */
  defaultInputValue?: string | undefined
  /**
   * Event handler called when the input value changes.
   */
  onInputValueChange?:
    | ((inputValue: string, eventDetails: AriaComboboxChangeEventDetails) => void)
    | undefined
  /**
   * Callback fired when an item is highlighted or unhighlighted.
   */
  onItemHighlighted?:
    | ((
        highlightedValue: Value | undefined,
        eventDetails: AriaComboboxHighlightEventDetails,
      ) => void)
    | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the hidden input.
   */
  form?: string | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the user should be unable to choose a different option.
   * @default false
   */
  readOnly?: boolean | undefined
  /**
   * Whether the user must choose a value before submitting a form.
   * @default false
   */
  required?: boolean | undefined
  /**
   * Ref to the input element.
   */
  inputRef?:
    | ((el: HTMLInputElement | null) => void)
    | { current: HTMLInputElement | null }
    | undefined
  /**
   * Whether the items are arranged in a 2D grid.
   * @default false
   */
  grid?: boolean | undefined
  /**
   * The items to be displayed in the list.
   */
  items?:
    | ReadonlyArray<Item>
    | ReadonlyArray<Group<Item>>
    | ComboboxItemCollection<Item, Value>
    | undefined
  /**
   * Externally filtered items to display in the list.
   */
  filteredItems?: ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined
  /**
   * Filter function used to match items against the input query, or `null` to disable filtering.
   */
  filter?:
    | ((itemValue: Item, query: string, itemToString?: (itemValue: Item) => string) => boolean)
    | null
    | undefined
  /**
   * Internal override for the filter query (used by Autocomplete inline mode).
   */
  filterQuery?: string | undefined
  /**
   * Whether the popup opens when clicking the input.
   * @default true
   */
  openOnInputClick?: boolean | undefined
  /**
   * Whether the first matching item is highlighted automatically while filtering.
   * @default false
   */
  autoHighlight?: boolean | 'always' | undefined
  /**
   * Whether the highlighted item should be preserved when the pointer leaves the list.
   * @default false
   */
  keepHighlight?: boolean | undefined
  /**
   * Whether moving the pointer over items should highlight them.
   * @default true
   */
  highlightItemOnHover?: boolean | undefined
  /**
   * Whether keyboard navigation loops focus from the end to the start of the list.
   * @default true
   */
  loopFocus?: boolean | undefined
  /**
   * Converts an item value to a string label for display in the input.
   */
  itemToStringLabel?: ((itemValue: Value) => string) | undefined
  /**
   * Converts an item value to a string value for form submission.
   */
  itemToStringValue?: ((itemValue: Value) => string) | undefined
  /**
   * Custom comparison logic used to determine if an item value matches the selected value.
   */
  isItemEqualToValue?: ItemEqualityComparer<Value> | undefined
  /**
   * Whether the list is virtualized.
   * @default false
   */
  virtualized?: boolean | undefined
  /**
   * Whether the list is rendered inline without using the component's own popup.
   * @default false
   */
  inline?: boolean | undefined
  /**
   * Whether pressing an item fills the input with its label.
   * @default true
   */
  fillInputOnItemPress?: boolean | undefined
  /**
   * Determines if the popup enters a modal state when open.
   * @default false
   */
  modal?: boolean | undefined
  /**
   * The maximum number of filtered items to display (`-1` for unlimited).
   * @default -1
   */
  limit?: number | undefined
  /**
   * Controls ARIA autocomplete mode.
   * @default 'list'
   */
  autoComplete?: ComboboxAutoCompleteMode | undefined
  /**
   * HTML `autocomplete` attribute hint for browser autofill.
   */
  formAutoComplete?: string | undefined
  /**
   * Locale used for string filtering.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * Whether clicking an item submits the owning form.
   * @default false
   */
  submitOnItemClick?: boolean | undefined
}

/**
 * @internal
 */
export function AriaCombobox<
  Value = any,
  Mode extends ComboboxSelectionMode = 'none',
  Item = Value,
>(props: AriaComboboxProps<Value, Mode, Item>): JSX.Element {
  const formCtx = useFormContext()
  const fieldCtx = useFieldRootContext()

  const id = createId(() => props.id, 'combobox')
  const [customListId, setListId] = createSignal<string | undefined>(undefined)
  const [customPopupId, setPopupId] = createSignal<string | undefined>(undefined)
  const listId = createMemo(() => customListId() ?? `${id()}-list`)
  const popupId = createMemo(() => customPopupId() ?? getComboboxPopupId(id()) ?? `${id()}-popup`)
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)

  const selectionMode = (): ComboboxSelectionMode => props.selectionMode
  const multiple = (): boolean => selectionMode() === 'multiple'
  const single = (): boolean => selectionMode() === 'single'
  const disabled = (): boolean => Boolean(fieldCtx.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(props.readOnly)
  const required = (): boolean => Boolean(props.required)
  const name = (): string | undefined => fieldCtx.name() ?? props.name
  const form = (): string | undefined => props.form
  const grid = (): boolean => Boolean(props.grid)
  const virtualized = (): boolean => Boolean(props.virtualized)
  const inline = (): boolean => Boolean(props.inline)
  const modal = (): boolean => Boolean(props.modal)
  const openOnInputClick = (): boolean => props.openOnInputClick ?? true
  const keepHighlight = (): boolean => Boolean(props.keepHighlight)
  const highlightItemOnHover = (): boolean => props.highlightItemOnHover ?? true
  const loopFocus = (): boolean => props.loopFocus ?? true
  const autoComplete = (): ComboboxAutoCompleteMode => props.autoComplete ?? 'list'
  const formAutoComplete = (): string | undefined => props.formAutoComplete
  const fillInputOnItemPress = (): boolean => props.fillInputOnItemPress ?? true
  const submitOnItemClick = (): boolean => Boolean(props.submitOnItemClick)
  const limit = (): number => props.limit ?? -1
  const isItemEqualToValue = (): ItemEqualityComparer =>
    props.isItemEqualToValue ?? defaultItemEquality

  const autoHighlight = createMemo<false | 'input-change' | 'always'>(() => {
    if (props.autoHighlight === 'always') {
      return 'always'
    }
    return props.autoHighlight ? 'input-change' : false
  })

  const collatorFilter = createMemo(() => getFilter({ locale: props.locale }))

  // Resolve collection vs plain array items
  const collection = createMemo<ItemCollection<Item, Value> | null>(() => {
    const raw = props.items
    if (raw === undefined || Array.isArray(raw)) {
      return null
    }
    const col = raw as unknown as ItemCollection<Item, Value>
    if (typeof col.label !== 'function') {
      throw new TypeError(
        'Base UI: the `items` prop received an object that is not a collection, ' +
          'so its items cannot be read. Pass an array of items, an array of groups with items, ' +
          'or the result of `createItems()`.',
      )
    }
    return col
  })

  const items = createMemo<ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined>(() => {
    const col = collection()
    return col
      ? col.data
      : (props.items as ReadonlyArray<Item> | ReadonlyArray<Group<Item>> | undefined)
  })

  const itemToValue = createMemo(() => collection()?.value)
  const storeItems = createMemo(() => (itemToValue() ? undefined : items()))
  const hasItems = createMemo(() => items() !== undefined)

  const externalWindow = createMemo(() => {
    const filtered = props.filteredItems
    const toVal = itemToValue()
    if (!filtered || !toVal) {
      return undefined
    }
    const flat = flattenLeafItems(filtered)
    const values = flat.map(toVal)
    let valueToItem: Map<any, any> | undefined

    return {
      values,
      findItem(itemValue: any, isEqual: ItemEqualityComparer) {
        if (!valueToItem) {
          valueToItem = new Map()
          for (let i = 0; i < values.length; i += 1) {
            if (!valueToItem.has(values[i])) {
              valueToItem.set(values[i], flat[i])
            }
          }
        }
        return findCollectionItem(valueToItem, itemValue, isEqual)
      },
    }
  })

  const itemToStringLabel = createMemo<((itemValue: any) => string) | undefined>(() => {
    // oxlint-disable-next-line subf/solid-reactivity -- snapshot is intentional; the memo re-runs when the source changes
    const col = collection()
    const propFn = props.itemToStringLabel
    if (!col) {
      return propFn
    }
    // oxlint-disable-next-line subf/solid-reactivity -- snapshot is intentional; the memo re-runs when the source changes
    const eq = isItemEqualToValue()
    // oxlint-disable-next-line subf/solid-reactivity -- snapshot is intentional; the memo re-runs when the source changes
    const ext = externalWindow()
    return (itemValue: Value) =>
      col.label(itemValue, eq, (unresolvedValue: any) => {
        const externalItem = ext?.findItem(unresolvedValue, eq)
        if (externalItem !== undefined && externalItem !== null) {
          return col.itemLabel(externalItem)
        }
        return stringifyAsLabel(unresolvedValue, propFn)
      })
  })

  const filterItemToString = createMemo<FilterItemToString | undefined>(() => {
    const col = collection()
    const propFn = props.itemToStringLabel
    if (!col) {
      return propFn
    }
    const labelFn = itemToStringLabel()
    return Object.assign((item: any) => col.itemLabel(item), {
      selected: (val: any) => stringifyAsLabel(val, labelFn),
    })
  })

  const stringifyValueLabel = (item: any): string => stringifyAsLabel(item, itemToStringLabel())

  const defaultSelected = untrack(() =>
    multiple() ? (props.defaultSelectedValue ?? EMPTY_ARRAY) : (props.defaultSelectedValue ?? null),
  )

  const [selectedValue, setSelectedValueInternal] = createControllableValue<any>({
    value: () => props.selectedValue,
    defaultValue: () => defaultSelected,
  })

  const hasExplicitInputValue = untrack(
    () => props.inputValue !== undefined || props.defaultInputValue !== undefined,
  )

  const initialInputValue = untrack(() => {
    if (hasExplicitInputValue) {
      return props.defaultInputValue ?? ''
    }
    if (single()) {
      return stringifyValueLabel(selectedValue())
    }
    return ''
  })

  const [inputValue, setInputValueInternal] = createControllableValue<string>({
    value: () => props.inputValue,
    defaultValue: () => initialInputValue,
  })

  const [open, setOpenInternal] = createControllableValue<boolean>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
  })

  const [queryChangedAfterOpen, setQueryChangedAfterOpen] = createSignal(false)
  const [closeQuery, setCloseQuery] = createSignal<string | null>(null)
  const [activeIndex, setActiveIndexSignal] = createSignal<number | null>(null)
  const registeredItemsMap = new Map<string, ComboboxRegisteredItem>()
  const [registeredItemsVersion, setRegisteredItemsVersion] = createSignal(0)
  const registeredItems = createMemo<Array<ComboboxRegisteredItem>>(() => {
    registeredItemsVersion()
    const next = Array.from(registeredItemsMap.values())
    if (next.length < 2) {
      return next
    }
    next.sort((a, b) => {
      const idxA = untrack(a.index)
      const idxB = untrack(b.index)
      if (idxA !== undefined && idxB !== undefined) {
        return idxA - idxB
      }
      const elA = untrack(a.element)
      const elB = untrack(b.element)
      if (elA && elB && elA !== elB) {
        const pos = elA.compareDocumentPosition(elB)
        if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
          return -1
        }
        if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
          return 1
        }
      }
      return 0
    })
    return next
  })

  // DOM element signals
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | undefined>(undefined)
  const [inputGroupElement, setInputGroupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [chipsElement, setChipsElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [listElement, setListElement] = createSignal<HTMLElement | undefined>(undefined)
  const [clearElement, setClearElement] = createSignal<HTMLButtonElement | undefined>(undefined)
  const [hiddenInputElement, setHiddenInputElement] = createSignal<HTMLInputElement | undefined>(
    undefined,
  )
  const [inputInsidePopup, setInputInsidePopup] = createSignal(false)
  const [inputFocused, setInputFocused] = createSignal(false)

  // Positioning state
  const [side, setSide] = createSignal<Side>('bottom')
  const [align, setAlign] = createSignal<Align>('start')
  const [anchorHidden, setAnchorHidden] = createSignal(false)
  const [instantType, setInstantType] = createSignal<'click' | 'dismiss' | undefined>(undefined)

  const selectionEventRef: { current: MouseEvent | PointerEvent | KeyboardEvent | null } = {
    current: null,
  }

  let preventUnmountOnCloseFlag = false

  const transition = createTransitionStatus({
    open: () => open() || inline(),
    onOpenChangeComplete: (isOpen) => {
      if (!isOpen) {
        setCloseQuery(null)
      }
      props.onOpenChangeComplete?.(isOpen)
    },
  })

  // Overlay layer registration for Escape & outside press
  const layerEntry: OverlayStackEntry = {
    contentElement: () => untrack(popupElement),
    triggerElement: () =>
      untrack(() => inputGroupElement() ?? chipsElement() ?? inputElement() ?? triggerElement()),
  }

  createEffect(
    () =>
      open() &&
      !inline() &&
      Boolean(
        popupElement() ??
        inputGroupElement() ??
        chipsElement() ??
        inputElement() ??
        triggerElement(),
      ),
    (isOpenPopup) => {
      if (!isOpenPopup) {
        return
      }
      const release = pushOverlayLayer(layerEntry)
      return () => {
        release()
      }
    },
  )

  // Forward inputRef prop when inputElement changes
  createEffect(inputElement, (el) => {
    const refProp = props.inputRef
    if (typeof refProp === 'function') {
      refProp(el ?? null)
    } else if (refProp && typeof refProp === 'object') {
      refProp.current = el ?? null
    }
    return () => {
      if (typeof refProp === 'function') {
        refProp(null)
      } else if (refProp && typeof refProp === 'object') {
        refProp.current = null
      }
    }
  })

  // Expose imperative actionsRef
  const actions: AriaComboboxActions = {
    unmount() {
      preventUnmountOnCloseFlag = false
      setOpenInternal(false)
    },
    close() {
      setOpen(false, createChangeEventDetails('none'))
    },
  }

  createEffect(
    () => props.actionsRef,
    (refProp) => {
      if (typeof refProp === 'function') {
        refProp(actions)
      } else if (refProp && typeof refProp === 'object') {
        refProp.current = actions
      }
      return () => {
        if (typeof refProp === 'function') {
          ;(refProp as (a: AriaComboboxActions | null) => void)(null)
        } else if (refProp && typeof refProp === 'object') {
          refProp.current = null
        }
      }
    },
  )

  const setOpen = (nextOpen: boolean, eventDetails: ComboboxChangeEventDetails) => {
    if (untrack(disabled) && nextOpen) {
      return
    }
    const currentOpen = untrack(open)
    if (currentOpen === nextOpen) {
      return
    }
    preventUnmountOnCloseFlag = false
    const openDetails: ComboboxOpenChangeEventDetails = Object.assign(eventDetails, {
      preventUnmountOnClose() {
        preventUnmountOnCloseFlag = true
      },
    })
    props.onOpenChange?.(nextOpen, openDetails)
    if (openDetails.isCanceled) {
      return
    }
    if (!nextOpen && openDetails.reason === 'escape-key') {
      setInstantType('dismiss')
    } else if (nextOpen && openDetails.reason === 'list-navigation') {
      setInstantType('click')
    } else {
      setInstantType(undefined)
    }
    if (!nextOpen) {
      setCloseQuery(String(untrack(inputValue)).trim())
      setQueryChangedAfterOpen(false)
      if (preventUnmountOnCloseFlag) {
        // Keep mounted until actionsRef.current.unmount() is called
        setOpenInternal(false)
        return
      }
    } else {
      setCloseQuery(null)
      setQueryChangedAfterOpen(
        eventDetails.reason === 'input-change' || eventDetails.reason === 'input-clear',
      )
    }
    setOpenInternal(nextOpen)
  }

  const setInputValue = (nextValue: string, eventDetails: ComboboxChangeEventDetails) => {
    if (eventDetails.reason === 'input-change' && nextValue === untrack(inputValue)) {
      return
    }
    props.onInputValueChange?.(nextValue, eventDetails)
    if (eventDetails.isCanceled) {
      return
    }
    setInputValueInternal(nextValue)
    if (untrack(open)) {
      setQueryChangedAfterOpen(true)
    }
  }

  const setSelectedValue = (nextValue: any, eventDetails: ComboboxChangeEventDetails) => {
    props.onSelectedValueChange?.(nextValue, eventDetails)
    if (eventDetails.isCanceled) {
      return
    }
    setSelectedValueInternal(nextValue)
    const fieldName = untrack(name)
    if (fieldName) {
      formCtx.clearErrors(fieldName)
    }
    if (fieldCtx.shouldValidateOnChange()) {
      fieldCtx.validation.change(nextValue)
    }
  }

  // Sync single-mode input value when controlled selectedValue changes externally
  let prevSingleSelected: any = untrack(selectedValue)
  createEffect(
    () => ({ isSingle: single(), val: selectedValue() }),
    ({ isSingle, val }) => {
      if (
        !isSingle ||
        !untrack(fillInputOnItemPress) ||
        hasExplicitInputValue ||
        props.inputValue !== undefined
      ) {
        prevSingleSelected = val
        return
      }
      if (!compareItemEquality(val, prevSingleSelected, untrack(isItemEqualToValue))) {
        prevSingleSelected = val
        setInputValueInternal(stringifyAsLabel(val, untrack(itemToStringLabel)))
      }
    },
  )

  // Field state synchronization
  const initialSelectedForDirty = untrack(selectedValue)
  const hasSelectedValue = createMemo(() => {
    if (selectionMode() === 'none') {
      return String(inputValue()).length > 0
    }
    return itemHasValue(selectedValue(), multiple(), props.itemToStringValue)
  })

  createEffect(
    () => ({
      filled: hasSelectedValue(),
      mode: selectionMode(),
      inVal: inputValue(),
      selVal: selectedValue(),
      eq: isItemEqualToValue(),
    }),
    ({ filled, mode, inVal, selVal, eq }) => {
      fieldCtx.setFilled(filled)
      if (mode === 'none') {
        fieldCtx.setDirty(inVal !== initialInputValue)
      } else {
        fieldCtx.setDirty(isSelectedValueDirty(selVal, initialSelectedForDirty, eq))
      }
    },
  )

  const controlSource = Symbol('combobox-field-control')
  const controlRefObj: { current: HTMLElement | null } = { current: null }

  createEffect(
    () => ({
      el: inputElement() ?? triggerElement() ?? hiddenInputElement() ?? null,
      currentId: id(),
      currentName: name(),
      mode: selectionMode(),
      val: selectionMode() === 'none' ? inputValue() : selectedValue(),
    }),
    ({ el, currentId, currentName, val }) => {
      controlRefObj.current = el
      fieldCtx.registerFieldControl(controlSource, {
        controlRef: controlRefObj,
        id: currentId,
        name: currentName,
        getValue: () =>
          untrack(selectionMode) === 'none' ? untrack(inputValue) : untrack(selectedValue),
        value: val,
      })
    },
  )

  onCleanup(() => {
    fieldCtx.registerFieldControl(controlSource, undefined)
  })

  // Form reset listener
  const [formResetTick, setFormResetTick] = createSignal(0)
  const hiddenInputs = new Map<HTMLInputElement, () => string>()
  createFormResetListener(
    () => hiddenInputElement() ?? inputElement(),
    (event) => {
      if (selectionMode() !== 'none') {
        const nextDefault = Array.isArray(defaultSelected) ? [...defaultSelected] : defaultSelected
        setSelectedValue(nextDefault, createChangeEventDetails('none', event))
      }
      setInputValue(initialInputValue, createChangeEventDetails('none', event))
      setFormResetTick((t) => t + 1)
    },
  )

  createEffect(formResetTick, (tick) => {
    if (tick === 0) {
      return
    }
    for (const [el, getExpected] of hiddenInputs) {
      if (!el.isConnected) {
        hiddenInputs.delete(el)
        continue
      }
      const expected = getExpected()
      if (el.value !== expected) {
        el.value = expected
      }
    }
  })

  // Filtering logic
  const isGrouped = createMemo(() => isGroupedItems(items()))

  const filterFn = createMemo(() => {
    if (props.filter === null) {
      return () => true
    }
    if (props.filter !== undefined) {
      return props.filter
    }
    return createCollatorItemFilter(collatorFilter(), filterItemToString())
  })

  const query = createMemo(() => {
    const cq = closeQuery()
    if (!open() && cq !== null) {
      return cq
    }
    return String(inputValue()).trim()
  })

  const selectedLabelString = createMemo(() =>
    single() ? stringifyValueLabel(selectedValue()) : '',
  )

  const shouldBypassFiltering = createMemo(() => {
    if (!single() || queryChangedAfterOpen()) {
      return false
    }
    const q = query()
    const selLabel = selectedLabelString()
    return q !== '' && selLabel.length === q.length && collatorFilter().contains(selLabel, q)
  })

  const filterQuery = createMemo(() =>
    shouldBypassFiltering() ? '' : (props.filterQuery ?? query()),
  )

  const shouldIgnoreExternalFiltering = createMemo(() => {
    if (!hasItems() || props.filteredItems === undefined || !shouldBypassFiltering()) {
      return false
    }
    const col = collection()
    return !col || col.hasValue(selectedValue(), isItemEqualToValue())
  })

  const flatItems = createMemo<ReadonlyArray<Item>>(() => {
    const current = items()
    return current ? flattenLeafItems<Item>(current) : EMPTY_ARRAY
  })

  const filteredItems = createMemo<ReadonlyArray<Item> | ReadonlyArray<Group<Item>>>(() => {
    if (props.filteredItems !== undefined && !shouldIgnoreExternalFiltering()) {
      return props.filteredItems
    }

    const currentItems = items()
    if (!currentItems) {
      return EMPTY_ARRAY
    }

    const q = filterQuery()
    const maxLimit = limit()
    const fn = filterFn()
    const toStr = filterItemToString()
    const hasCustomFilter = props.filter !== undefined && props.filter !== null

    if (isGrouped()) {
      const groupedItems = currentItems as ReadonlyArray<Group<Item>>
      const resultingGroups: Array<Group<Item>> = []
      let currentCount = 0

      for (const group of groupedItems) {
        if (maxLimit > -1 && currentCount >= maxLimit) {
          break
        }
        const remainingLimit = maxLimit > -1 ? maxLimit - currentCount : Infinity
        const bypassEmpty = q === '' && !hasCustomFilter
        const itemsToTake = bypassEmpty ? group.items.slice(0, remainingLimit) : []

        if (!bypassEmpty) {
          for (const item of group.items) {
            if (itemsToTake.length >= remainingLimit) {
              break
            }
            if (fn(item, q, toStr)) {
              itemsToTake.push(item)
            }
          }
        }

        if (itemsToTake.length > 0) {
          resultingGroups.push({ ...group, items: itemsToTake })
          currentCount += itemsToTake.length
        }
      }

      return resultingGroups
    }

    const flat = flatItems()
    if (q === '' && !hasCustomFilter) {
      return maxLimit > -1 ? flat.slice(0, maxLimit) : flat
    }

    const limitedItems: Array<Item> = []
    for (const item of flat) {
      if (maxLimit > -1 && limitedItems.length >= maxLimit) {
        break
      }
      if (fn(item, q, toStr)) {
        limitedItems.push(item)
      }
    }
    return limitedItems
  })

  const flatFilteredValues = createMemo<ReadonlyArray<any>>(() => {
    const ext = externalWindow()
    const filtered = filteredItems()
    if (ext && filtered === props.filteredItems) {
      return ext.values
    }
    const flat = flattenLeafItems<Item>(filtered)
    const toVal = itemToValue()
    return toVal ? flat.map((item) => toVal(item)) : flat
  })

  const hasNullItemLabel = createMemo(() => {
    const currentItems = storeItems()
    if (!currentItems) {
      return false
    }
    const flat = flattenLeafItems(currentItems)
    return flat.some(
      (item) =>
        item !== undefined &&
        item !== null &&
        typeof item === 'object' &&
        'value' in item &&
        (item as { value: unknown }).value === null &&
        'label' in item &&
        (item as { label: unknown }).label !== undefined &&
        (item as { label: unknown }).label !== null &&
        (item as { label: unknown }).label !== '',
    )
  })

  const hasSelectionChips = createMemo(
    () => multiple() && Array.isArray(selectedValue()) && selectedValue().length > 0,
  )

  const resolveItemValue = (rawValue: any): any => {
    const toVal = itemToValue()
    if (!toVal || rawValue === null || rawValue === undefined) {
      return rawValue
    }
    if (typeof rawValue === 'object') {
      return toVal(rawValue)
    }
    return rawValue
  }

  const isValueSelected = (val: any): boolean => {
    const mode = selectionMode()
    if (mode === 'none') {
      return false
    }
    const resolvedVal = resolveItemValue(val)
    const current = selectedValue()
    const eq = isItemEqualToValue()
    if (mode === 'multiple') {
      return Array.isArray(current) && selectedValueIncludes(current, resolvedVal, eq)
    }
    return compareItemEquality(resolvedVal, current, eq)
  }

  // Register/unregister DOM items sorted lazily in document order
  const registerItem = (item: ComboboxRegisteredItem) => {
    registeredItemsMap.set(item.id, item)
    setRegisteredItemsVersion((v) => v + 1)
    return () => {
      if (registeredItemsMap.get(item.id) === item) {
        registeredItemsMap.delete(item.id)
        setRegisteredItemsVersion((v) => v + 1)
      }
    }
  }

  const highlightedId = createMemo(() => {
    const idx = activeIndex()
    if (idx === undefined || idx === null) {
      return undefined
    }
    return registeredItems()[idx]?.id
  })

  let lastNotifiedValue: any = undefined
  let lastNotifiedIndex: number = -1

  const setActiveIndex = (
    index: number | null,
    reason: ComboboxHighlightEventReason = 'none',
    event?: Event,
  ) => {
    setActiveIndexSignal(index)
    const list = untrack(registeredItems)
    const item = index !== undefined && index !== null ? list[index] : undefined
    const nextVal = item ? item.value : undefined
    const nextIdx = index ?? -1

    if (nextIdx !== lastNotifiedIndex || !Object.is(nextVal, lastNotifiedValue)) {
      lastNotifiedIndex = nextIdx
      lastNotifiedValue = nextVal
      props.onItemHighlighted?.(
        nextVal,
        createGenericEventDetails(reason, event, {
          index: nextIdx,
        }) as ComboboxHighlightEventDetails,
      )
    }
  }

  // Auto-highlight effect
  createEffect(
    () => ({
      isOpen: open() || inline(),
      mode: autoHighlight(),
      q: inputValue(),
      list: registeredItems(),
    }),
    ({ isOpen, mode, list }) => {
      if (!isOpen) {
        if (untrack(activeIndex) !== null) {
          setActiveIndex(null, 'none')
        }
        return
      }
      if (mode === 'always' || (mode === 'input-change' && untrack(queryChangedAfterOpen))) {
        const firstEnabled = list.findIndex((item) => !untrack(item.disabled))
        if (firstEnabled >= 0) {
          setActiveIndex(firstEnabled, 'none')
        } else if (untrack(activeIndex) !== null) {
          setActiveIndex(null, 'none')
        }
      }
    },
  )

  const navigateList = (direction: 'next' | 'prev' | 'first' | 'last', event: KeyboardEvent) => {
    const list = untrack(registeredItems)
    if (list.length === 0) {
      return
    }
    const current = untrack(activeIndex)
    const shouldLoop = untrack(loopFocus)
    let nextIndex = -1

    if (direction === 'first') {
      nextIndex = list.findIndex((item) => !untrack(item.disabled))
    } else if (direction === 'last') {
      for (let i = list.length - 1; i >= 0; i -= 1) {
        if (!untrack(list[i]!.disabled)) {
          nextIndex = i
          break
        }
      }
    } else {
      const step = direction === 'next' ? 1 : -1
      const start =
        current === undefined || current === null ? (step === 1 ? -1 : list.length) : current
      if (shouldLoop) {
        let idx = start
        for (let tried = 0; tried < list.length; tried += 1) {
          idx = (idx + step + list.length) % list.length
          if (!untrack(list[idx]!.disabled)) {
            nextIndex = idx
            break
          }
        }
      } else {
        for (let idx = start + step; idx >= 0 && idx < list.length; idx += step) {
          if (!untrack(list[idx]!.disabled)) {
            nextIndex = idx
            break
          }
        }
      }
    }

    if (nextIndex >= 0) {
      setActiveIndex(nextIndex, 'keyboard', event)
      const itemEl = untrack(list[nextIndex]!.element)
      const container = untrack(listElement) ?? untrack(popupElement)
      if (itemEl && container) {
        scrollIntoViewWithin(itemEl, container)
      }
    }
  }

  const requestSubmit = () => {
    const el = untrack(inputElement) ?? untrack(hiddenInputElement)
    const owningForm = el?.form ?? el?.closest('form')
    if (owningForm) {
      if (typeof owningForm.requestSubmit === 'function') {
        owningForm.requestSubmit()
      } else {
        owningForm.submit()
      }
    }
  }

  const handleSelection = (
    itemValue: any,
    event: MouseEvent | PointerEvent | KeyboardEvent,
    reason: ComboboxReason = 'item-press',
  ) => {
    if (untrack(disabled) || untrack(readOnly)) {
      return
    }

    const resolvedItemValue = untrack(() => resolveItemValue(itemValue))
    const mode = untrack(selectionMode)
    const details = createChangeEventDetails(reason as ComboboxChangeEventReason, event)

    if (mode === 'none') {
      if (untrack(fillInputOnItemPress)) {
        const label = stringifyValueLabel(resolvedItemValue)
        setInputValue(label, details)
      }
      if (!details.isCanceled) {
        if (!untrack(inline)) {
          setOpen(false, createChangeEventDetails('item-press', event))
        }
        if (untrack(submitOnItemClick)) {
          requestSubmit()
        }
      }
      return
    }

    if (mode === 'multiple') {
      const current = Array.isArray(untrack(selectedValue)) ? untrack(selectedValue) : []
      const eq = untrack(isItemEqualToValue)
      const alreadySelected = selectedValueIncludes(current, resolvedItemValue, eq)
      const nextValues = alreadySelected
        ? removeItem(current, resolvedItemValue, eq)
        : [...current, resolvedItemValue]

      setSelectedValue(nextValues, details)
      if (!details.isCanceled && untrack(fillInputOnItemPress) && untrack(inputValue) !== '') {
        setInputValue('', createChangeEventDetails('item-press', event))
      }
      return
    }

    // Single selection mode
    setSelectedValue(resolvedItemValue, details)
    if (!details.isCanceled) {
      if (untrack(fillInputOnItemPress) && props.selectedValue === undefined) {
        const label = stringifyValueLabel(resolvedItemValue)
        setInputValue(label, createChangeEventDetails('item-press', event))
      }
      if (!untrack(inline)) {
        setOpen(false, createChangeEventDetails('item-press', event))
      }
    }
  }

  const handleClear = (event: MouseEvent | KeyboardEvent) => {
    if (untrack(disabled) || untrack(readOnly)) {
      return
    }
    const mode = untrack(selectionMode)
    const clearDetails = createChangeEventDetails('clear-press', event)
    if (mode === 'multiple') {
      setSelectedValue([], clearDetails)
    } else if (mode === 'single') {
      setSelectedValue(null, clearDetails)
    }
    if (!clearDetails.isCanceled) {
      setInputValue('', createChangeEventDetails('clear-press', event))
    }
    setActiveIndex(null, 'none', event)
    untrack(inputElement)?.focus()
  }

  const serializedHiddenValues = createMemo<Array<string>>(() => {
    if (selectionMode() === 'none') {
      return []
    }
    const val = selectedValue()
    if (multiple()) {
      if (!Array.isArray(val) || val.length === 0) {
        return []
      }
      return val.map((v) => stringifyAsValue(v, props.itemToStringValue))
    }
    return [stringifyAsValue(val, props.itemToStringValue)]
  })

  const rootContextValue: ComboboxRootContextValue = {
    id,
    listId,
    setListId,
    popupId,
    setPopupId,
    labelId,
    setLabelId,
    selectionMode,
    multiple,
    open: () => open() || inline(),
    mounted: () => transition.mounted() || inline(),
    transitionStatus: transition.transitionStatus,
    transition,
    setOpen,
    selectedValue,
    setSelectedValue,
    hasSelectedValue,
    inputValue,
    setInputValue,
    disabled,
    readOnly,
    required,
    name,
    form,
    grid,
    virtualized,
    inline,
    modal,
    openOnInputClick,
    autoHighlight,
    keepHighlight,
    highlightItemOnHover,
    loopFocus,
    autoComplete,
    formAutoComplete,
    fillInputOnItemPress,
    submitOnItemClick,
    itemToStringLabel,
    itemToStringValue: () => props.itemToStringValue,
    isItemEqualToValue,
    isValueSelected,
    hasNullItemLabel,
    hasSelectionChips,
    activeIndex,
    highlightedId,
    setActiveIndex,
    items: registeredItems,
    registerItem,
    handleSelection,
    requestSubmit,
    inputElement,
    setInputElement,
    inputGroupElement,
    setInputGroupElement,
    triggerElement,
    setTriggerElement,
    chipsElement,
    setChipsElement,
    positionerElement,
    setPositionerElement,
    popupElement,
    setPopupElement,
    listElement,
    setListElement,
    clearElement,
    setClearElement,
    inputInsidePopup,
    setInputInsidePopup,
    side,
    setSide,
    align,
    setAlign,
    anchorHidden,
    setAnchorHidden,
    instantType,
    setInstantType,
    layerEntry,
    inputFocused,
    setInputFocused,
    storeItems,
    selectionEventRef,
    handleClear,
    navigateList,
  }

  const derivedItemsValue = {
    filteredItems,
    flatFilteredValues,
    items,
    hasItems,
    isGrouped,
  }

  onCleanup(() => {
    registeredItemsMap.clear()
  })

  return (
    <ComboboxRootContextProvider value={rootContextValue}>
      <ComboboxDerivedItemsContextProvider value={derivedItemsValue}>
        <ComboboxInputValueContextProvider value={inputValue}>
          <ComboboxHasItemsContextProvider value={hasItems}>
            {props.children}
            <Show when={Boolean(name()) && selectionMode() !== 'none'}>
              <Show
                when={multiple()}
                fallback={
                  <HiddenInput
                    ref={(el) => {
                      setHiddenInputElement(el)
                      hiddenInputs.set(el, () => untrack(serializedHiddenValues)[0] ?? '')
                    }}
                    name={name()}
                    form={form()}
                    value={serializedHiddenValues()[0] ?? ''}
                    disabled={disabled()}
                    required={required()}
                  />
                }
              >
                <Show
                  when={serializedHiddenValues().length > 0}
                  fallback={
                    <HiddenInput
                      ref={(el) => setHiddenInputElement(el)}
                      name={name()}
                      form={form()}
                      value=""
                      disabled={disabled()}
                      required={required()}
                    />
                  }
                >
                  <For each={serializedHiddenValues()}>
                    {(val, idx) => (
                      <HiddenInput
                        ref={(el) => {
                          if (idx() === 0) {
                            setHiddenInputElement(el)
                          }
                          hiddenInputs.set(el, () => val)
                        }}
                        name={name()}
                        form={form()}
                        value={val}
                        disabled={disabled()}
                      />
                    )}
                  </For>
                </Show>
              </Show>
            </Show>
          </ComboboxHasItemsContextProvider>
        </ComboboxInputValueContextProvider>
      </ComboboxDerivedItemsContextProvider>
    </ComboboxRootContextProvider>
  )
}

export namespace AriaCombobox {
  export type Props<
    Value = any,
    Mode extends ComboboxSelectionMode = 'none',
    Item = Value,
  > = AriaComboboxProps<Value, Mode, Item>
  export type State = AriaComboboxState
  export type Actions = AriaComboboxActions
  export type ChangeEventReason = AriaComboboxChangeEventReason
  export type ChangeEventDetails = AriaComboboxChangeEventDetails
  export type OpenChangeEventDetails = AriaComboboxOpenChangeEventDetails
  export type HighlightEventReason = AriaComboboxHighlightEventReason
  export type HighlightEventDetails = AriaComboboxHighlightEventDetails
}
