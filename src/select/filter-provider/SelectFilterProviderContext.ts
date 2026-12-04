import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import type { REASONS } from '../../internals/reasons'

export const SELECT_FILTER_POPUP_CLOSE_REASON = 'popup-close' as const

export type SelectFilterProviderChangeEventReason =
  | typeof REASONS.inputChange
  | typeof REASONS.inputClear
  | typeof REASONS.clearPress
  | typeof SELECT_FILTER_POPUP_CLOSE_REASON

export type SelectFilterProviderChangeEventDetails = BaseUIChangeEventDetails<
  SelectFilterProviderChangeEventReason,
  {
    /**
     * When `reason` is `input-clear` in multiple mode, indicates whether an item press caused the
     * clear.
     */
    isItemPress?: boolean | undefined
  }
>

/**
 * The filtering props of `Select.FilterProvider`, applied to the root directly inside it.
 */
export interface SelectFilterProviderOptions {
  /**
   * Function used to match items against the query. Receives each item's `label` (or its
   * rendered text) and the trimmed query, and keeps the item when it returns `true`.
   * By default, items match when they contain the query, ignoring case, accents, and punctuation.
   * Pass `null` when rendering filtered items yourself.
   */
  filter?: ((text: string, query: string) => boolean) | null | undefined
  /**
   * Whether filtering highlights the first matching item automatically.
   * - `true`: highlight it while the query is not empty.
   * - `'always'`: highlight it even when the query is empty.
   *
   * Opening the select from the keyboard highlights the selected item either way, or, when none
   * is selected, the first item (the last with ArrowUp). With either value, the arrow keys wrap
   * within the list rather than returning to the input, and with `'always'` a pointer highlight
   * stays when the pointer leaves.
   * @default false
   */
  autoHighlight?: boolean | 'always' | undefined
  /**
   * The locale the default `filter` uses for string comparison.
   * Defaults to the user's runtime locale.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * The uncontrolled filter query when the select is initially rendered.
   * To render a controlled query, use the `value` prop instead.
   */
  defaultValue?: string | undefined
  /**
   * The filter query, not the selected value (`value` on `<Select.Root>`). Use when controlled.
   * Once the popup finishes closing, `onValueChange` is called with an empty query. The
   * controlled value changes only when the consumer updates this prop.
   */
  value?: string | undefined
  /**
   * Event handler called when the filter query changes.
   */
  onValueChange?:
    | ((value: string, eventDetails: SelectFilterProviderChangeEventDetails) => void)
    | undefined
}

export interface SelectFilterProviderContextValue {
  filter: Accessor<((text: string, query: string) => boolean) | null | undefined>
  autoHighlight: Accessor<boolean | 'always'>
  locale: Accessor<Intl.LocalesArgument | undefined>
  value: Accessor<string | undefined>
  defaultValue: Accessor<string | undefined>
  onValueChange: () =>
    | ((value: string, eventDetails: SelectFilterProviderChangeEventDetails) => void)
    | undefined
}

export const [
  SelectFilterProviderContextProvider,
  useSelectFilterProviderContext,
  useOptionalSelectFilterProviderContext,
] = createContextProvider<SelectFilterProviderContextValue | null>('SelectFilterProvider', null)

export interface SelectFilterContextValue {
  /** The current filter input value (controlled or uncontrolled). */
  query: Accessor<string>
  /** The active query used for filtering items while mounted. */
  effectiveQuery: Accessor<string>
  /** Updates the filter query and notifies `onValueChange`. */
  onQueryChange: (value: string, eventDetails: SelectFilterProviderChangeEventDetails) => void
  /** Returns whether the given item text matches the active query. */
  matchesQuery: (text: string) => boolean
  /** Whether the consumer passed `filter={null}` to handle filtering manually. */
  isManualFilter: Accessor<boolean>
  /** Auto-highlight configuration from `Select.FilterProvider`. */
  autoHighlight: Accessor<boolean | 'always'>
  /** Whether no matching items are currently visible. */
  isEmpty: Accessor<boolean>
  /** The `<Select.Input>` DOM element. */
  inputElement: Accessor<HTMLInputElement | undefined>
  setInputElement: (el: HTMLInputElement | undefined) => void
  /** Whether the filter input currently shows its focus ring. */
  inputFocusVisible: Accessor<boolean>
  setInputFocusVisible: (visible: boolean) => void
  /** Whether the last interaction modality was keyboard. */
  keyboardModality: Accessor<boolean>
  setKeyboardModality: (value: boolean) => void
}

export const [SelectFilterContextProvider, useSelectFilterContext, useOptionalSelectFilterContext] =
  createContextProvider<SelectFilterContextValue | null>('SelectFilter', null)

/**
 * Throws when a filter part renders in a select that isn't wrapped in `Select.FilterProvider`.
 */
export function useSelectFilterPart(part: string): SelectFilterContextValue {
  const ctx = useOptionalSelectFilterContext()
  if (!ctx) {
    throw new Error(
      `Base UI: <Select.${part}> must be placed in a select wrapped in <Select.FilterProvider>. ` +
        'It reads the filter query and the matching items from the provider, which a plain ' +
        'select does not have. Wrap the <Select.Root> it belongs to in <Select.FilterProvider>. ' +
        'See https://base-ui.com/react/components/select#filtering',
    )
  }
  return ctx
}
