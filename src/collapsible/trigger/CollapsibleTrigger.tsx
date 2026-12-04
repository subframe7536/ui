import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'

import type { CollapsibleRootState } from '../root/CollapsibleRoot'
import { useCollapsibleRootContext } from '../root/CollapsibleRootContext'

export interface CollapsibleTriggerState extends CollapsibleRootState {}

export interface CollapsibleTriggerProps
  extends NativeButtonProps, BaseUIComponentProps<'button', CollapsibleTriggerState> {}

/**
 * A button that opens and closes the collapsible panel.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
 */
export function CollapsibleTrigger(props: CollapsibleTriggerProps): JSX.Element {
  const context = useCollapsibleRootContext()

  const disabled = (): boolean => Boolean(props.disabled || context.disabled())
  const isNativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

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

  const state = (): CollapsibleTriggerState => ({
    ...context.state(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'disabled',
    'nativeButton',
    'tabindex',
    'type',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CollapsibleTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as CollapsibleTriggerState, {
            get: (_, key) => state()[key as keyof CollapsibleTriggerState],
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
      type={button.type()}
      disabled={button.disabled()}
      role={button.role()}
      tabindex={button.tabIndex()}
      aria-disabled={button.ariaDisabled()}
      aria-controls={context.open() ? context.panelId() : undefined}
      aria-expanded={context.open() ? 'true' : 'false'}
      data-panel-open={context.open() ? '' : undefined}
      data-disabled={button.dataDisabled()}
      data-starting-style={context.transitionStatus() === 'starting' ? '' : undefined}
      data-ending-style={context.transitionStatus() === 'ending' ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        button.handleClick(event, (e) => context.handleTrigger(e))
      })}
      onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
      onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
    />
  )
}

export namespace CollapsibleTrigger {
  export type State = CollapsibleTriggerState
  export type Props = CollapsibleTriggerProps
}
