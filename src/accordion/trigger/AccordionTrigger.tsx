import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { useCollapsibleRootContext } from '../../collapsible/root/CollapsibleRootContext'
import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import type { CompositeItem } from '../../internals/composite'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import type { AccordionItemState } from '../item/AccordionItem'
import { useAccordionItemContext } from '../item/AccordionItemContext'
import { useAccordionRootContext } from '../root/AccordionRootContext'

export interface AccordionTriggerState extends AccordionItemState {}

export interface AccordionTriggerProps
  extends NativeButtonProps, BaseUIComponentProps<'button', AccordionTriggerState> {}

/**
 * A button that opens and closes the corresponding panel.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
 */
export function AccordionTrigger(props: AccordionTriggerProps): JSX.Element {
  const rootContext = useAccordionRootContext()
  const itemContext = useAccordionItemContext()
  const collapsible = useCollapsibleRootContext()

  const disabled = (): boolean => Boolean(props.disabled || collapsible.disabled())
  const isNativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

  const [triggerEl, setTriggerEl] = createSignal<HTMLElement | null>(null)
  const triggerItem: CompositeItem = {
    element: () => triggerEl() ?? undefined,
    disabled,
  }

  createEffect(triggerEl, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerTrigger(triggerItem)
  })

  const registeredId = (): string | undefined =>
    typeof props.id === 'string' && props.id ? props.id : undefined
  const id = (): string => registeredId() ?? itemContext.defaultTriggerId()

  createEffect(registeredId, (regId) => {
    itemContext.setTriggerId((currentId) => regId ?? (currentId === null ? undefined : currentId))
    return () => {
      itemContext.setTriggerId((currentId) => (currentId === regId ? null : currentId))
    }
  })

  const button = createButtonBehavior({
    disabled,
    nativeButton: isNativeButton,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : undefined,
    type: () =>
      props.type === 'button' || props.type === 'submit' || props.type === 'reset'
        ? props.type
        : undefined,
  })

  const state = (): AccordionTriggerState => ({
    ...itemContext.state(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'id',
    'disabled',
    'nativeButton',
    'tabindex',
    'type',
    'onClick',
    'onFocus',
    'onKeyDown',
    'onKeyUp',
    'onMouseUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: AccordionTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as AccordionTriggerState, {
            get: (_, key) => state()[key as keyof AccordionTriggerState],
          }),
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
      id={id()}
      type={button.type()}
      disabled={button.disabled()}
      role={button.role()}
      tabindex={button.tabIndex()}
      aria-disabled={button.ariaDisabled()}
      aria-controls={collapsible.open() ? collapsible.panelId() : undefined}
      aria-expanded={collapsible.open() ? 'true' : 'false'}
      data-panel-open={collapsible.open() ? '' : undefined}
      data-disabled={button.dataDisabled()}
      data-orientation={itemContext.state().orientation}
      data-index={itemContext.state().index >= 0 ? String(itemContext.state().index) : undefined}
      data-starting-style={collapsible.transitionStatus() === 'starting' ? '' : undefined}
      data-ending-style={collapsible.transitionStatus() === 'ending' ? '' : undefined}
      {...rest}
      ref={[props.ref, (el) => setTriggerEl(el as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseUp={props.onMouseUp ? composeHandlers(props.onMouseUp, () => {}) : undefined}
      onClick={composeHandlers(props.onClick, (event) => {
        button.handleClick(event, (e) => collapsible.handleTrigger(e))
      })}
      onFocus={composeHandlers(props.onFocus, () => {
        rootContext.focusTriggerItem(triggerItem)
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (!rootContext.handleTriggerKeyDown(event)) {
          button.handleKeyDown(event)
        }
      })}
      onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
    />
  )
}

export namespace AccordionTrigger {
  export type State = AccordionTriggerState
  export type Props = AccordionTriggerProps
}
