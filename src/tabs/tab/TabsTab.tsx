import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useTabsListContext } from '../list/TabsListContext'
import type { TabsRootOrientation } from '../root/TabsRoot'
import { useTabsRootContext } from '../root/TabsRootContext'
import type { TabsTabRegistration } from '../root/TabsRootContext'

export type TabsTabValue = any | null

export type TabsTabActivationDirection = 'left' | 'right' | 'up' | 'down' | 'none'

export interface TabsTabPosition {
  left: number
  right: number
  top: number
  bottom: number
}

export interface TabsTabSize {
  width: number
  height: number
}

export interface TabsTabMetadata {
  disabled: boolean
  id: string | undefined
  value: TabsTabValue | undefined
}

export interface TabsTabState extends Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the component is active.
   */
  active: boolean
  /**
   * The component orientation.
   */
  orientation: TabsRootOrientation
  /**
   * The direction used for tab activation.
   */
  tabActivationDirection: TabsTabActivationDirection
}

export interface TabsTabProps
  extends NativeButtonProps, Omit<BaseUIComponentProps<'button', TabsTabState>, 'value'> {
  /**
   * The value of the Tab.
   */
  value: TabsTabValue
  /**
   * Whether the Tab is disabled.
   *
   * If a first Tab on a `<Tabs.List>` is disabled, it won't initially be selected.
   * Instead, the next enabled Tab will be selected.
   * However, it does not work like this during server-side rendering, as it is not known
   * during pre-rendering which Tabs are disabled.
   * To work around it, ensure that `defaultValue` or `value` on `<Tabs.Root>` is set to an enabled Tab's value.
   */
  disabled?: boolean | undefined
}

function getDeepActiveElement(doc: Document): Element | null {
  let active = doc.activeElement
  while (active && active.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement
  }
  return active
}

/**
 * An individual interactive tab button that toggles the corresponding panel.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
 */
export function TabsTab(props: TabsTabProps): JSX.Element {
  const root = useTabsRootContext()
  const list = useTabsListContext()

  const disabled = (): boolean => Boolean(props.disabled)
  const active = (): boolean => props.value === root.value()
  const nativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'tab')
  const [tabElement, setTabElement] = createSignal<HTMLElement | null>(null)

  const tabItem: TabsTabRegistration = {
    element: () => tabElement() ?? undefined,
    disabled,
    id,
    value: () => props.value,
  }

  createEffect(
    () => tabElement(),
    (el) => {
      if (!el) {
        return
      }
      const unregisterItem = list.registerCompositeItem(tabItem)
      const unregisterResize = list.registerTabResizeObserverElement(el)
      return () => {
        unregisterResize()
        unregisterItem()
      }
    },
  )

  let isNavigating = false
  let isPressing = false
  let isMainButton = false
  let cleanupPointerListeners: (() => void) | undefined

  onCleanup(() => {
    cleanupPointerListeners?.()
    cleanupPointerListeners = undefined
  })

  // Keep the roving-focus highlighted item in sync with the active tab
  // when the value prop changes externally.
  createEffect(
    () => ({
      isActive: active(),
      isDisabled: disabled(),
      items: list.compositeItems(),
      highlightedIndex: list.activeIndex(),
      listElement: list.tabsListElement(),
    }),
    ({ isActive, isDisabled, items, highlightedIndex, listElement }) => {
      if (isNavigating) {
        isNavigating = false
        return
      }

      const index = items.indexOf(tabItem)
      if (!isActive || !(index > -1) || highlightedIndex === index) {
        return
      }

      if (listElement !== undefined && listElement !== null) {
        const activeEl = getDeepActiveElement(listElement.ownerDocument)
        if (activeEl && listElement.contains(activeEl)) {
          return
        }
      }

      if (!isDisabled) {
        list.setActiveIndex(index)
      }
    },
  )

  const button = createButtonBehavior({
    disabled,
    nativeButton,
    focusableWhenDisabled: () => true,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : list.getItemTabIndex(tabItem),
    type: () =>
      props.type === 'button' || props.type === 'submit' || props.type === 'reset'
        ? props.type
        : undefined,
  })

  const activate = (event: Event): void => {
    const trigger = event.currentTarget instanceof Element ? event.currentTarget : undefined
    root.onValueChange(
      untrack(() => props.value),
      createChangeEventDetails(REASONS.none, event, trigger, {
        activationDirection: 'none' as TabsTabActivationDirection,
      }),
    )
  }

  const handleClick = (event: MouseEvent): void => {
    button.handleClick(event, (ev) => {
      if (untrack(active)) {
        return
      }
      activate(ev)
    })
  }

  const handleFocus = (event: FocusEvent): void => {
    if (!untrack(disabled)) {
      const idx = untrack(list.compositeItems).indexOf(tabItem)
      if (idx > -1) {
        list.setActiveIndex(idx)
      }
    }

    if (untrack(active) || untrack(disabled)) {
      return
    }

    if (untrack(list.activateOnFocus) && (!isPressing || isMainButton)) {
      activate(event)
    }
  }

  const handlePointerDown = (event: PointerEvent): void => {
    if (untrack(active) || untrack(disabled)) {
      return
    }

    isPressing = true
    isMainButton = event.button === 0

    const doc =
      event.currentTarget instanceof Node
        ? (event.currentTarget.ownerDocument ?? document)
        : document

    cleanupPointerListeners?.()

    const handlePointerEnd = (): void => {
      isPressing = false
      isMainButton = false
      doc.removeEventListener('pointerup', handlePointerEnd)
      doc.removeEventListener('pointercancel', handlePointerEnd)
      cleanupPointerListeners = undefined
    }

    doc.addEventListener('pointerup', handlePointerEnd)
    doc.addEventListener('pointercancel', handlePointerEnd)
    cleanupPointerListeners = handlePointerEnd
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    isNavigating = true
    button.handleKeyDown(event)
  }

  const handleKeyUp = (event: KeyboardEvent): void => {
    button.handleKeyUp(event)
  }

  const state = (): TabsTabState => ({
    get disabled() {
      return disabled()
    },
    get active() {
      return active()
    },
    get orientation() {
      return root.orientation()
    },
    get tabActivationDirection() {
      return root.tabActivationDirection()
    },
  })

  const rest = omit(
    props,
    'value',
    'disabled',
    'nativeButton',
    'id',
    'type',
    'tabindex',
    'render',
    'class',
    'style',
    'ref',
    'onClick',
    'onFocus',
    'onPointerDown',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TabsTabState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <Render
      role="tab"
      id={id()}
      type={button.type()}
      disabled={button.disabled()}
      aria-controls={root.getTabPanelIdByValue(props.value)}
      aria-selected={active() ? 'true' : 'false'}
      aria-disabled={button.ariaDisabled()}
      tabindex={button.tabIndex()}
      data-active={active() ? '' : undefined}
      data-disabled={button.dataDisabled()}
      data-orientation={root.orientation()}
      data-activation-direction={root.tabActivationDirection()}
      {...rest}
      ref={[props.ref, (el) => setTabElement(el as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, handleClick) as ElementPropsOf<'button'>['onClick']}
      onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'button'>['onFocus']}
      onPointerDown={
        composeHandlers(
          props.onPointerDown,
          handlePointerDown,
        ) as ElementPropsOf<'button'>['onPointerDown']
      }
      onKeyDown={
        composeHandlers(props.onKeyDown, handleKeyDown) as ElementPropsOf<'button'>['onKeyDown']
      }
      onKeyUp={composeHandlers(props.onKeyUp, handleKeyUp) as ElementPropsOf<'button'>['onKeyUp']}
    />
  )
}

export namespace TabsTab {
  export type Value = TabsTabValue
  export type ActivationDirection = TabsTabActivationDirection
  export type Position = TabsTabPosition
  export type Size = TabsTabSize
  export type Metadata = TabsTabMetadata
  export type State = TabsTabState
  export type Props = TabsTabProps
}
