import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import type { TabsRootState } from '../root/TabsRoot'
import { useTabsRootContext } from '../root/TabsRootContext'
import type { TabsPanelRegistration } from '../root/TabsRootContext'
import type { TabsTabValue } from '../tab/TabsTab'

export interface TabsPanelMetadata {
  id?: string | undefined
  value: TabsTabValue
}

export interface TabsPanelState extends TabsRootState {
  /**
   * Whether the component is hidden.
   */
  hidden: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface TabsPanelProps extends Omit<BaseUIComponentProps<'div', TabsPanelState>, 'value'> {
  /**
   * The value of the TabPanel. It will be shown when the Tab with the corresponding value is active.
   */
  value: TabsTabValue
  /**
   * Whether to keep the HTML element in the DOM while the panel is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A panel displayed when the corresponding tab is active.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tabs](https://base-ui.com/react/components/tabs)
 */
export function TabsPanel(props: TabsPanelProps): JSX.Element {
  const root = useTabsRootContext()

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'tabpanel')
  const [panelElement, setPanelElement] = createSignal<HTMLDivElement | null>(null)

  const open = (): boolean => props.value === root.value()
  const transition = createTransitionStatus({ open })
  const hidden = (): boolean => !transition.mounted()
  const keepMounted = (): boolean => Boolean(props.keepMounted)
  const shouldRender = (): boolean => keepMounted() || transition.mounted()

  const panelItem: TabsPanelRegistration = {
    element: () => panelElement() ?? undefined,
  }

  createEffect(
    () => (shouldRender() ? panelElement() : null),
    (el) => {
      if (!el) {
        return
      }
      const unregisterTransition = transition.registerElement(el)
      const unregisterPanel = root.registerPanel(panelItem)
      return () => {
        unregisterPanel()
        unregisterTransition()
      }
    },
  )

  createEffect(
    () => ({
      panelId: id(),
      panelValue: props.value,
      shouldRegister: !hidden() || keepMounted(),
    }),
    ({ panelId, panelValue, shouldRegister }) => {
      if (!shouldRegister || !panelId) {
        return
      }
      return root.registerMountedTabPanel(panelValue, panelId)
    },
  )

  const panelIndex = (): number => root.getPanelIndex(panelItem)

  const state = (): TabsPanelState => ({
    get hidden() {
      return hidden()
    },
    get orientation() {
      return root.orientation()
    },
    get tabActivationDirection() {
      return root.tabActivationDirection()
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  })

  const rest = omit(
    props,
    'value',
    'keepMounted',
    'id',
    'tabindex',
    'render',
    'class',
    'style',
    'ref',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TabsPanelState) => JSX.Element)(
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
    <Show when={shouldRender()}>
      <Render
        role="tabpanel"
        id={id()}
        aria-labelledby={root.getTabIdByPanelValue(props.value)}
        hidden={hidden()}
        tabindex={props.tabindex ?? (open() ? 0 : -1)}
        inert={(!open() ? '' : undefined) as unknown as boolean | undefined}
        data-index={panelIndex() >= 0 ? panelIndex() : undefined}
        data-hidden={hidden() ? '' : undefined}
        data-orientation={root.orientation()}
        data-activation-direction={root.tabActivationDirection()}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => setPanelElement(el as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </Show>
  )
}

export namespace TabsPanel {
  export type Metadata = TabsPanelMetadata
  export type State = TabsPanelState
  export type Props = TabsPanelProps
}
