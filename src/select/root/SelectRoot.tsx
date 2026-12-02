import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, createSignal, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import { HiddenInput } from '../../internals/hidden-input'
import { acquireAriaHideOutside } from '../../internals/overlay/aria-hide'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { acquireBodyScrollLock } from '../../internals/overlay/scroll-lock'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'

import { SelectProvider } from './SelectRootContext'
import type {
  SelectContextValue,
  SelectRegisteredItem,
  SelectRootChangeEventDetails,
  SelectRootChangeEventReason,
} from './SelectRootContext'

export type { SelectRootChangeEventDetails, SelectRootChangeEventReason }

export interface SelectRootState {}

export interface SelectRootActions {
  close: () => void
}

export type SelectItemsInput<Value> =
  | Record<string, string>
  | ReadonlyArray<{ label: string; value: Value }>

export type SelectRootValue<Value, Multiple extends boolean | undefined> =
  Multiple extends true ? Array<Value> : Value | null

export interface SelectRootProps<Value = string, Multiple extends boolean | undefined = false> {
  value?: SelectRootValue<Value, Multiple> | undefined
  defaultValue?: SelectRootValue<Value, Multiple> | undefined
  onValueChange?:
    | ((value: SelectRootValue<Value, Multiple>, eventDetails: SelectRootChangeEventDetails) => void)
    | undefined
  multiple?: Multiple
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean, eventDetails: SelectRootChangeEventDetails) => void) | undefined
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  items?: SelectItemsInput<Value> | undefined
  isItemEqualToValue?: ((itemValue: Value, value: Value) => boolean) | undefined
  itemToStringLabel?: ((itemValue: Value) => string) | undefined
  itemToStringValue?: ((itemValue: Value) => string) | undefined
  highlightItemOnHover?: boolean | undefined
  modal?: boolean | undefined
  disabled?: boolean | undefined
  readOnly?: boolean | undefined
  required?: boolean | undefined
  name?: string | undefined
  id?: string | undefined
  actionsRef?: ((actions: SelectRootActions) => void) | undefined
  children?: JSX.Element
}

function sortItemsByDomOrder(list: Array<SelectRegisteredItem>): Array<SelectRegisteredItem> {
  return [...list].sort((a, b) => {
    const elA = a.element()
    const elB = b.element()
    if (!elA || !elB || elA === elB) {
      return 0
    }
    const pos = elA.compareDocumentPosition(elB)
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
      return -1
    }
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
      return 1
    }
    return 0
  })
}

export function SelectRoot<Value = string, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>,
): JSX.Element {
  const multiple = createMemo(() => Boolean(props.multiple))
  const disabled = createMemo(() => Boolean(props.disabled))
  const readOnly = createMemo(() => Boolean(props.readOnly))
  const required = createMemo(() => Boolean(props.required))
  const modal = createMemo(() => props.modal ?? true)
  const highlightItemOnHover = createMemo(() => props.highlightItemOnHover ?? true)

  const itemEquals = (a: unknown, b: unknown): boolean => {
    if (props.isItemEqualToValue) {
      return props.isItemEqualToValue(a as Value, b as Value)
    }
    return Object.is(a, b)
  }

  const [value, setValueState] = createControllableValue<unknown, SelectRootChangeEventDetails>({
    value: () => props.value,
    defaultValue: () =>
      props.defaultValue !== undefined ? props.defaultValue : multiple() ? [] : null,
    onChange(nextValue, eventDetails) {
      props.onValueChange?.(nextValue as SelectRootValue<Value, Multiple>, eventDetails)
    },
  })

  const [open, setOpenState] = createControllableValue<boolean, SelectRootChangeEventDetails>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
    onChange(nextOpen, eventDetails) {
      props.onOpenChange?.(nextOpen, eventDetails)
    },
  })

  const transition = createTransitionStatus({
    open,
    onOpenChangeComplete(nextOpen) {
      props.onOpenChangeComplete?.(nextOpen)
    },
  })

  const defaultListId = createId(() => (props.id ? `${props.id}-list` : undefined), 'select-list')
  const [listId, setListId] = createSignal(defaultListId())
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const [hasExplicitList, setHasExplicitList] = createSignal(false)
  const [highlightedId, setHighlightedId] = createSignal<string | undefined>(undefined)
  const [registeredItems, setRegisteredItems] = createSignal<Array<SelectRegisteredItem>>([])
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [arrowElement, setArrowElement] = createSignal<HTMLElement | undefined>(undefined)
  const [side, setSide] = createSignal<Side>('bottom')
  const [align, setAlign] = createSignal<Align>('center')

  const items = createMemo(() => sortItemsByDomOrder(registeredItems()))

  function registerItem(item: SelectRegisteredItem): () => void {
    setRegisteredItems((prev) => [...prev.filter((entry) => entry.id !== item.id), item])
    return () => {
      setRegisteredItems((prev) => prev.filter((entry) => entry.id !== item.id))
    }
  }

  const hasValue = createMemo(() => {
    const current = value()
    if (multiple()) {
      return Array.isArray(current) && current.length > 0
    }
    return current !== null && current !== undefined
  })

  function isValueSelected(itemValue: unknown): boolean {
    const current = value()
    if (multiple()) {
      return Array.isArray(current) && current.some((entry) => itemEquals(itemValue, entry))
    }
    return current !== null && current !== undefined && itemEquals(itemValue, current)
  }

  function selectValue(itemValue: unknown, eventDetails: SelectRootChangeEventDetails): void {
    if (disabled() || readOnly()) {
      return
    }
    if (multiple()) {
      const current = Array.isArray(untrack(value)) ? [...(untrack(value) as Array<unknown>)] : []
      const existingIndex = current.findIndex((entry) => itemEquals(itemValue, entry))
      if (existingIndex >= 0) {
        current.splice(existingIndex, 1)
      } else {
        current.push(itemValue)
      }
      setValueState(current, eventDetails)
      return
    }
    setValueState(itemValue, eventDetails)
  }

  function setOpen(nextOpen: boolean, eventDetails: SelectRootChangeEventDetails): void {
    if (nextOpen && (disabled() || readOnly())) {
      return
    }
    setOpenState(nextOpen, eventDetails)
  }

  function getLabelForValue(itemValue: unknown): string | undefined {
    if (itemValue === null || itemValue === undefined) {
      return undefined
    }
    if (props.itemToStringLabel) {
      return props.itemToStringLabel(itemValue as Value)
    }
    if (props.items) {
      if (Array.isArray(props.items)) {
        const match = props.items.find((entry) => itemEquals(entry.value, itemValue))
        if (match) {
          return match.label
        }
      } else {
        const key = String(itemValue)
        if (Object.prototype.hasOwnProperty.call(props.items, key)) {
          return (props.items as Record<string, string>)[key]
        }
      }
    }
    const registered = items().find((entry) => itemEquals(entry.value, itemValue))
    if (registered) {
      const label = registered.label()
      if (label) {
        return label
      }
    }
    return String(itemValue)
  }

  const layerEntry: OverlayStackEntry = {
    contentElement: () => popupElement() ?? positionerElement(),
    triggerElement,
  }

  createEffect(
    () => ({ isOpen: open(), popup: popupElement() }),
    ({ isOpen, popup }) => {
      if (!isOpen || !popup) {
        return
      }
      return pushOverlayLayer(layerEntry)
    },
  )

  createEffect(
    () => ({ isOpen: open(), isModal: modal(), popup: popupElement() }),
    ({ isOpen, isModal, popup }) => {
      if (!isOpen || !isModal || !popup) {
        return
      }
      const releaseScroll = acquireBodyScrollLock(popup)
      const releaseAria = acquireAriaHideOutside(popup)
      return () => {
        releaseAria()
        releaseScroll()
      }
    },
  )

  if (props.actionsRef) {
    untrack(() =>
      props.actionsRef?.({
        close() {
          setOpen(false, createChangeEventDetails(REASONS.imperativeAction))
        },
      }),
    )
  }

  const serializedFormValue = createMemo(() => {
    const current = value()
    if (current === null || current === undefined) {
      return ''
    }
    if (Array.isArray(current)) {
      return current
        .map((entry) =>
          props.itemToStringValue ? props.itemToStringValue(entry as Value) : String(entry),
        )
        .join(',')
    }
    return props.itemToStringValue ? props.itemToStringValue(current as Value) : String(current)
  })

  const contextValue: SelectContextValue = {
    open,
    mounted: transition.mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    value,
    multiple,
    disabled,
    readOnly,
    required,
    modal,
    highlightItemOnHover,
    hasValue,
    isValueSelected,
    selectValue,
    setOpen,
    getLabelForValue,
    highlightedId,
    setHighlightedId,
    items,
    registerItem,
    triggerElement,
    setTriggerElement,
    popupElement,
    setPopupElement,
    positionerElement,
    setPositionerElement,
    arrowElement,
    setArrowElement,
    listId,
    setListId,
    labelId,
    setLabelId,
    hasExplicitList,
    setHasExplicitList,
    side,
    setSide,
    align,
    setAlign,
    layerEntry,
  }

  return (
    <SelectProvider value={contextValue}>
      {props.children}
      <Show when={props.name !== undefined}>
        <HiddenInput
          name={props.name}
          value={serializedFormValue()}
          disabled={disabled()}
          required={required()}
        />
      </Show>
    </SelectProvider>
  )
}

export namespace SelectRoot {
  export type Props<Value = string, Multiple extends boolean | undefined = false> =
    SelectRootProps<Value, Multiple>
  export type State = SelectRootState
  export type Actions = SelectRootActions
  export type ChangeEventReason = SelectRootChangeEventReason
  export type ChangeEventDetails = SelectRootChangeEventDetails
}
