import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, omit } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import {
  arePaginationEntriesEqual,
  clampPage,
  getPaginationItems,
  MAX_BOUNDARY_COUNT,
  MAX_SIBLING_COUNT,
  normalizeInteger,
} from '../utils/range'
import type { PaginationFixedItems } from '../utils/range'

import { PaginationRootProvider } from './PaginationRootContext'
import type {
  PaginationRootChangeEventDetails,
  PaginationRootChangeEventReason,
  PaginationRootContextValue,
} from './PaginationRootContext'

export type { PaginationRootChangeEventDetails, PaginationRootChangeEventReason }

export interface PaginationRootActions {
  /**
   * Navigates to a specific 1-indexed page number.
   */
  goToPage: (page: number) => void
  /**
   * Navigates to the previous page if available.
   */
  previous: () => void
  /**
   * Navigates to the next page if available.
   */
  next: () => void
}

export interface PaginationRootState extends Record<string, unknown> {
  /**
   * The active 1-indexed page number.
   */
  value: number
  /**
   * The total number of pages.
   */
  count: number
  /**
   * Whether the pagination component is disabled.
   */
  disabled: boolean
}

export interface PaginationRootProps extends BaseUIComponentProps<'nav', PaginationRootState> {
  /**
   * The total number of pages. Non-integer or values less than `1` are normalized to at least `1`.
   */
  count: number
  /**
   * The controlled 1-indexed page number.
   */
  value?: number | undefined
  /**
   * The uncontrolled initial 1-indexed page number.
   * @default 1
   */
  defaultValue?: number | undefined
  /**
   * Event handler called when the page number changes.
   */
  onValueChange?:
    | ((value: number, eventDetails: PaginationRootChangeEventDetails) => void)
    | undefined
  /**
   * Number of always-visible sibling pages on each side of the current page.
   * @default 1
   */
  siblingCount?: number | undefined
  /**
   * Number of always-visible pages at the beginning and end of the pagination range.
   * @default 1
   */
  boundaryCount?: number | undefined
  /**
   * Whether to keep the total number of rendered items constant to prevent layout shift.
   * Passing `'no-ellipsis'` keeps a fixed item count without rendering ellipsis entries.
   * @default false
   */
  fixedItems?: PaginationFixedItems | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A ref to imperative actions for navigating pages programmatically.
   */
  actionsRef?: ((actions: PaginationRootActions) => void) | undefined
}

/**
 * Groups all parts of the pagination component and manages page navigation state.
 * Renders a `<nav>` element.
 */
export function PaginationRoot(props: PaginationRootProps): JSX.Element {
  const count = createMemo(() => normalizeInteger(props.count, 1, 1, Number.MAX_SAFE_INTEGER))
  const disabled = () => Boolean(props.disabled)
  const siblingCount = createMemo(() =>
    normalizeInteger(props.siblingCount, 1, 0, MAX_SIBLING_COUNT),
  )
  const boundaryCount = createMemo(() =>
    normalizeInteger(props.boundaryCount, 1, 0, MAX_BOUNDARY_COUNT),
  )
  const fixedItems = (): PaginationFixedItems => props.fixedItems ?? false

  const [rawValue, setRawValue] = createControllableValue<number, PaginationRootChangeEventDetails>(
    {
      value: () =>
        props.value !== undefined
          ? normalizeInteger(props.value, 1, 1, Number.MAX_SAFE_INTEGER)
          : undefined,
      defaultValue: () => normalizeInteger(props.defaultValue, 1, 1, Number.MAX_SAFE_INTEGER),
      onChange: (nextValue, eventDetails) => {
        props.onValueChange?.(nextValue, eventDetails)
      },
    },
  )

  const value = createMemo(() => clampPage(rawValue(), count()))

  const items = createMemo(
    () =>
      getPaginationItems({
        value: value(),
        count: count(),
        siblingCount: siblingCount(),
        boundaryCount: boundaryCount(),
        fixedItems: fixedItems(),
      }),
    { equals: arePaginationEntriesEqual },
  )

  const selectPage: PaginationRootContextValue['selectPage'] = (
    targetPage,
    reason,
    event,
    trigger,
  ) => {
    if (disabled() && reason !== REASONS.imperativeAction) {
      return
    }

    const normalized = normalizeInteger(targetPage, value(), 1, Number.MAX_SAFE_INTEGER)
    const next = clampPage(normalized, count())
    if (next === value()) {
      return
    }

    const details = createChangeEventDetails(
      reason,
      event as never,
      trigger,
    ) as PaginationRootChangeEventDetails
    setRawValue(next, details)
  }

  const actions: PaginationRootActions = {
    goToPage(page) {
      selectPage(page, REASONS.imperativeAction)
    },
    previous() {
      selectPage(value() - 1, REASONS.imperativeAction)
    },
    next() {
      selectPage(value() + 1, REASONS.imperativeAction)
    },
  }

  createEffect(
    () => props.actionsRef,
    (actionsRef) => {
      if (typeof actionsRef === 'function') {
        actionsRef(actions)
      }
    },
  )

  const contextValue: PaginationRootContextValue = {
    value,
    count,
    disabled,
    items,
    selectPage,
  }

  const state: PaginationRootState = {
    get value() {
      return value()
    },
    get count() {
      return count()
    },
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(
    props,
    'count',
    'value',
    'defaultValue',
    'onValueChange',
    'siblingCount',
    'boundaryCount',
    'fixedItems',
    'disabled',
    'actionsRef',
    'aria-label',
  )

  return (
    <PaginationRootProvider value={contextValue}>
      <Render
        defaultTag="nav"
        state={state}
        aria-label={props['aria-label'] ?? 'Pagination'}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
      />
    </PaginationRootProvider>
  )
}

export namespace PaginationRoot {
  export type State = PaginationRootState
  export type Props = PaginationRootProps
  export type Actions = PaginationRootActions
  export type ChangeEventReason = PaginationRootChangeEventReason
  export type ChangeEventDetails = PaginationRootChangeEventDetails
}
