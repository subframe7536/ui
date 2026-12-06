import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import {
  CollapsibleRootContext,
  createCollapsibleRoot,
} from '../../collapsible/root/CollapsibleRootContext'
import type { CollapsibleRootChangeEventDetails } from '../../collapsible/root/CollapsibleRootContext'
import type { CompositeItem } from '../../internals/composite'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import type { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState, createId } from '../../internals/utils'
import type { AccordionRootState } from '../root/AccordionRoot'
import { useAccordionRootContext } from '../root/AccordionRootContext'

import { AccordionItemContext } from './AccordionItemContext'
import type { AccordionItemContextValue } from './AccordionItemContext'

export type AccordionItemChangeEventReason = typeof REASONS.triggerPress | typeof REASONS.none

export type AccordionItemChangeEventDetails =
  BaseUIChangeEventDetails<AccordionItemChangeEventReason>

export interface AccordionItemState extends AccordionRootState {
  /**
   * Whether the accordion item's panel is currently hidden.
   */
  hidden: boolean
  /**
   * The item index.
   */
  index: number
  /**
   * Whether the component is open.
   */
  open: boolean
}

export interface AccordionItemProps extends BaseUIComponentProps<'div', AccordionItemState> {
  /**
   * Whether the accordion item should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A unique value that identifies this accordion item.
   * If no value is provided, a unique ID will be generated automatically.
   * Use when controlling the accordion programmatically, or to set an initial
   * open state.
   */
  value?: any
  /**
   * Event handler called when the panel is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: AccordionItem.ChangeEventDetails) => void)
    | undefined
}

/**
 * Groups an accordion header with the corresponding panel.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
 */
export function AccordionItem(props: AccordionItemProps): JSX.Element {
  const rootContext = useAccordionRootContext()

  const fallbackValue = createId(undefined, 'accordion-item')
  const value = (): unknown => (props.value !== undefined ? props.value : fallbackValue())
  const disabled = (): boolean => Boolean(props.disabled || rootContext.disabled())
  const isOpen = (): boolean => rootContext.value().includes(value())

  const [itemEl, setItemEl] = createSignal<HTMLElement | null>(null)
  const compositeItem: CompositeItem = {
    element: () => itemEl() ?? undefined,
    disabled,
  }

  createEffect(itemEl, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerItem(compositeItem)
  })

  const index = (): number => rootContext.getItemIndex(compositeItem)

  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: CollapsibleRootChangeEventDetails,
  ): void => {
    props.onOpenChange?.(nextOpen, eventDetails)
    if (eventDetails.isCanceled) {
      return
    }
    rootContext.handleValueChange(value(), nextOpen, eventDetails)
  }

  const collapsible = createCollapsibleRoot({
    open: isOpen,
    defaultOpen: () => false,
    disabled,
    onOpenChange: handleOpenChange,
  })

  const defaultTriggerId = createId(undefined, 'accordion-trigger')
  const [registeredTriggerId, setRegisteredTriggerId] = createSignal<string | null | undefined>(
    undefined,
  )

  const triggerId = (): string | undefined => {
    const reg = registeredTriggerId()
    return reg === null ? undefined : (reg ?? defaultTriggerId())
  }

  const setTriggerId = (
    updater: (prev: string | null | undefined) => string | null | undefined,
  ): void => {
    setRegisteredTriggerId((prev) => updater(prev))
  }

  const state = (): AccordionItemState => ({
    ...rootContext.state(),
    hidden: !isOpen() && !collapsible.mounted(),
    index: index(),
    disabled: disabled(),
    open: isOpen(),
  })

  const itemContext: AccordionItemContextValue = {
    defaultTriggerId,
    open: isOpen,
    state,
    setTriggerId,
    triggerId,
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'disabled', 'value', 'onOpenChange')

  return (
    <CollapsibleRootContext value={collapsible}>
      <AccordionItemContext value={itemContext}>
        <Render
          defaultTag="div"
          render={props.render}
          state={createGetterState(state, [
            'value',
            'disabled',
            'orientation',
            'hidden',
            'index',
            'open',
          ])}
          data-open={isOpen() ? '' : undefined}
          data-closed={isOpen() ? undefined : ''}
          data-disabled={disabled() ? '' : undefined}
          data-orientation={rootContext.orientation()}
          data-index={index() >= 0 ? String(index()) : undefined}
          data-starting-style={collapsible.transitionStatus() === 'starting' ? '' : undefined}
          data-ending-style={collapsible.transitionStatus() === 'ending' ? '' : undefined}
          {...rest}
          ref={[props.ref, (el) => setItemEl(el as HTMLElement)]}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={typeof props.style === 'function' ? props.style(state()) : props.style}
        />
      </AccordionItemContext>
    </CollapsibleRootContext>
  )
}

export namespace AccordionItem {
  export type State = AccordionItemState
  export type Props = AccordionItemProps
  export type ChangeEventReason = AccordionItemChangeEventReason
  export type ChangeEventDetails = AccordionItemChangeEventDetails
}
