import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createDomCollection } from '../../internals/composite'
import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  Orientation as BaseOrientation,
  RenderElementProps,
} from '../../internals/types'
import type { TabsTabActivationDirection, TabsTabValue } from '../tab/TabsTab'

import { TabsRootContextProvider } from './TabsRootContext'
import type {
  TabsPanelRegistration,
  TabsRootContextValue,
  TabsTabRegistration,
} from './TabsRootContext'

export type TabsRootOrientation = BaseOrientation

export interface TabsRootState extends Record<string, unknown> {
  /**
   * The component orientation.
   */
  orientation: TabsRootOrientation
  /**
   * The direction used for tab activation.
   */
  tabActivationDirection: TabsTabActivationDirection
}

export type TabsRootChangeEventReason =
  | typeof REASONS.none
  | typeof REASONS.disabled
  | 'missing'
  | 'initial'

export type TabsRootChangeEventDetails = BaseUIChangeEventDetails<
  TabsRootChangeEventReason,
  { activationDirection: TabsTabActivationDirection }
>

export interface TabsRootProps extends BaseUIComponentProps<'div', TabsRootState> {
  /**
   * The value of the currently active `Tab`. Use when the component is controlled.
   * When the value is `null`, no Tab will be active.
   */
  value?: TabsTabValue | undefined
  /**
   * The default value. Use when the component is not controlled.
   * When the value is `null`, no Tab will be active.
   * @default 0
   */
  defaultValue?: TabsTabValue | undefined
  /**
   * The component orientation (layout flow direction).
   * @default 'horizontal'
   */
  orientation?: TabsRootOrientation | undefined
  /**
   * Callback invoked when new value is being set.
   *
   * The event `reason` is `'none'` for user-initiated changes, such as a click
   * or keyboard navigation; `'initial'` for the first automatic selection or
   * fallback in uncontrolled roots when `defaultValue` is omitted or
   * `undefined`, including when the implicit initial value is disabled or
   * missing; `'disabled'` for automatic fallback when the selected tab becomes
   * disabled in uncontrolled roots; or `'missing'` for automatic fallback when
   * the selected tab is removed, or when an explicit `defaultValue` never
   * matches a mounted tab in uncontrolled roots.
   *
   * For automatic changes, the selected value can be `null` when no enabled Tab
   * is available as a fallback.
   *
   * Automatic changes cannot be canceled; calling `eventDetails.cancel()` for
   * `'initial'`, `'disabled'`, or `'missing'` has no effect.
   */
  onValueChange?:
    | ((value: TabsTabValue, eventDetails: TabsRootChangeEventDetails) => void)
    | undefined
}

function findTabElement(
  tabs: ReadonlyArray<TabsTabRegistration>,
  value: TabsTabValue,
): HTMLElement | null {
  for (const tab of tabs) {
    if (untrack(tab.value) === value) {
      return untrack(tab.element) ?? null
    }
  }
  return null
}

function computeActivationDirection(
  oldValue: TabsTabValue | null,
  newValue: TabsTabValue | null,
  orientation: TabsRootOrientation,
  tabs: ReadonlyArray<TabsTabRegistration>,
): TabsTabActivationDirection {
  if (oldValue === undefined || oldValue === null || newValue === undefined || newValue === null) {
    return 'none'
  }

  const [positionProp, backward, forward] =
    orientation === 'horizontal'
      ? (['left', 'left', 'right'] as const)
      : (['top', 'up', 'down'] as const)

  const oldTab = findTabElement(tabs, oldValue)
  const newTab = findTabElement(tabs, newValue)

  if (oldTab === undefined || oldTab === null || newTab === undefined || newTab === null) {
    if (
      oldTab !== newTab &&
      (typeof oldValue === 'number' || typeof oldValue === 'string') &&
      typeof oldValue === typeof newValue
    ) {
      return newValue > oldValue ? forward : backward
    }
    return 'none'
  }

  const oldPosition = oldTab.getBoundingClientRect()[positionProp]
  const newPosition = newTab.getBoundingClientRect()[positionProp]

  if (newPosition < oldPosition) {
    return backward
  }
  if (newPosition > oldPosition) {
    return forward
  }

  return 'none'
}

/**
 * Groups the tabs and the corresponding panels.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
 */
export function TabsRoot(props: TabsRootProps): JSX.Element {
  const hasExplicitDefaultValueProp = untrack(() => props.defaultValue !== undefined)
  const initialDefaultValue: TabsTabValue = untrack(() =>
    props.defaultValue !== undefined ? props.defaultValue : 0,
  )

  const orientation = (): TabsRootOrientation => props.orientation ?? 'horizontal'
  const isControlled = (): boolean => props.value !== undefined

  const [value, setValue] = createControllableValue<TabsTabValue, TabsRootChangeEventDetails>({
    value: () => props.value,
    defaultValue: () => initialDefaultValue,
  })

  const tabsCollection = createDomCollection<TabsTabRegistration>()
  const panelsCollection = createDomCollection<TabsPanelRegistration>()

  const [mountedTabPanels, setMountedTabPanels] = createSignal<Map<TabsTabValue, string>>(new Map())
  const [tabActivationDirection, setTabActivationDirection] =
    createSignal<TabsTabActivationDirection>('none')

  let previousValue: TabsTabValue = untrack(value)
  let shouldNotifyInitialValueChange = !hasExplicitDefaultValueProp
  let shouldHonorDisabledDefaultValue = hasExplicitDefaultValueProp
  let didRegisterTabs = false
  let lastKnownTabElement: HTMLElement | undefined

  createEffect(
    () => ({
      currentValue: value(),
      currentOrientation: orientation(),
      currentTabs: tabsCollection.items(),
    }),
    ({ currentValue, currentOrientation, currentTabs }) => {
      if (Object.is(previousValue, currentValue)) {
        return
      }

      const direction = computeActivationDirection(
        previousValue,
        currentValue,
        currentOrientation,
        currentTabs,
      )
      setTabActivationDirection(direction)

      const incomplete =
        previousValue !== undefined &&
        previousValue !== null &&
        currentValue !== undefined &&
        currentValue !== null &&
        findTabElement(currentTabs, currentValue) === null

      if (!incomplete) {
        previousValue = currentValue
      }
    },
  )

  const onValueChange = (
    newValue: TabsTabValue,
    eventDetails: TabsRootChangeEventDetails,
  ): void => {
    const currentValue = untrack(value)
    const activationDirection = computeActivationDirection(
      currentValue,
      newValue,
      untrack(orientation),
      untrack(tabsCollection.items),
    )

    eventDetails.activationDirection = activationDirection

    untrack(() => props.onValueChange?.(newValue, eventDetails))

    if (eventDetails.isCanceled) {
      return
    }

    setValue(() => newValue)
  }

  const notifyAutomaticValueChange = (
    nextValue: TabsTabValue,
    reason: TabsRootChangeEventReason,
  ): void => {
    untrack(() =>
      props.onValueChange?.(
        nextValue,
        createChangeEventDetails(reason, undefined, undefined, {
          activationDirection: 'none' as TabsTabActivationDirection,
        }),
      ),
    )
  }

  // Uncontrolled roots own automatic fallback when the selected tab is disabled or missing.
  createEffect(
    () => {
      const controlled = isControlled()
      const currentTabs = tabsCollection.items()
      const currentValue = value()
      const tabStates = currentTabs.map((tab) => ({
        value: tab.value(),
        disabled: tab.disabled(),
        element: tab.element(),
      }))
      return { controlled, currentValue, tabStates }
    },
    ({ controlled, currentValue, tabStates }) => {
      if (controlled) {
        return
      }

      const commitAutomaticValueChange = (
        fallbackValue: TabsTabValue,
        fallbackReason: TabsRootChangeEventReason,
      ): void => {
        previousValue = fallbackValue
        setTabActivationDirection('none')
        setValue(() => fallbackValue)
        notifyAutomaticValueChange(fallbackValue, fallbackReason)
        shouldNotifyInitialValueChange = false
      }

      if (tabStates.length === 0) {
        if (didRegisterTabs && currentValue !== null && !lastKnownTabElement?.isConnected) {
          commitAutomaticValueChange(null, 'missing')
        }
        return
      }

      didRegisterTabs = true
      lastKnownTabElement = tabStates[0]?.element

      const selectedTab = tabStates.find((tab) => tab.value === currentValue)
      const firstEnabledTab = tabStates.find((tab) => !tab.disabled)
      const firstEnabledTabValue: TabsTabValue | undefined = firstEnabledTab?.value

      const selectionIsDisabled = Boolean(selectedTab?.disabled)
      const selectionIsMissing =
        (selectedTab === undefined || selectedTab === null) && currentValue !== null

      if (!selectionIsDisabled && Object.is(currentValue, initialDefaultValue)) {
        shouldHonorDisabledDefaultValue = false
      }

      if (
        shouldHonorDisabledDefaultValue &&
        selectionIsDisabled &&
        Object.is(currentValue, initialDefaultValue)
      ) {
        return
      }

      const notifyInitial = shouldNotifyInitialValueChange

      if (selectionIsDisabled || selectionIsMissing) {
        const fallbackValue: TabsTabValue =
          firstEnabledTabValue !== undefined ? firstEnabledTabValue : null

        if (Object.is(currentValue, fallbackValue)) {
          shouldNotifyInitialValueChange = false
          return
        }

        let fallbackReason: TabsRootChangeEventReason = 'missing'
        if (notifyInitial) {
          fallbackReason = 'initial'
        } else if (selectionIsDisabled) {
          fallbackReason = REASONS.disabled
        }

        commitAutomaticValueChange(fallbackValue, fallbackReason)
        return
      }

      if (notifyInitial && selectedTab !== undefined && selectedTab !== null) {
        notifyAutomaticValueChange(currentValue, 'initial')
        shouldNotifyInitialValueChange = false
      }
    },
  )

  const registerMountedTabPanel = (panelValue: TabsTabValue, panelId: string): (() => void) => {
    setMountedTabPanels((prev) => {
      const next = new Map(prev)
      next.set(panelValue, panelId)
      return next
    })

    return () => {
      setMountedTabPanels((prev) => {
        if (prev.get(panelValue) !== panelId) {
          return prev
        }
        const next = new Map(prev)
        next.delete(panelValue)
        return next
      })
    }
  }

  const getTabElementBySelectedValue = (selectedValue: TabsTabValue): HTMLElement | null => {
    const currentTabs = tabsCollection.items()
    for (const tab of currentTabs) {
      if (tab.value() === selectedValue) {
        return tab.element() ?? null
      }
    }
    return null
  }

  const getTabPanelIdByValue = (tabValue: TabsTabValue): string | undefined =>
    mountedTabPanels().get(tabValue)

  const tabByValueMap = createMemo(() => {
    const map = new Map<TabsTabValue, TabsTabRegistration>()
    for (const tab of tabsCollection.items()) {
      const val = tab.value()
      if (!map.has(val)) {
        map.set(val, tab)
      }
    }
    return map
  })

  const getTabIdByPanelValue = (tabPanelValue: TabsTabValue): string | undefined =>
    tabByValueMap().get(tabPanelValue)?.id()

  const getPanelIndex = (item: TabsPanelRegistration): number =>
    panelsCollection.items().indexOf(item)

  const contextValue: TabsRootContextValue = {
    value,
    onValueChange,
    orientation,
    tabActivationDirection,
    tabs: tabsCollection.items,
    registerTab: tabsCollection.registerItem,
    getTabElementBySelectedValue,
    getTabIdByPanelValue,
    getTabPanelIdByValue,
    registerMountedTabPanel,
    registerPanel: panelsCollection.registerItem,
    getPanelIndex,
  }

  const state = (): TabsRootState => ({
    get orientation() {
      return orientation()
    },
    get tabActivationDirection() {
      return tabActivationDirection()
    },
  })

  const rest = omit(
    props,
    'value',
    'defaultValue',
    'orientation',
    'onValueChange',
    'render',
    'class',
    'style',
    'ref',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TabsRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <TabsRootContextProvider value={contextValue}>
      <Render
        data-orientation={orientation()}
        data-activation-direction={tabActivationDirection()}
        {...rest}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </TabsRootContextProvider>
  )
}

export namespace TabsRoot {
  export type State = TabsRootState
  export type Props = TabsRootProps
  export type Orientation = TabsRootOrientation
  export type ChangeEventReason = TabsRootChangeEventReason
  export type ChangeEventDetails = TabsRootChangeEventDetails
}
