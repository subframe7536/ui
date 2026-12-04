import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { composeHandlers, ensureBaseUIEvent } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import { callHandler } from '../../internals/utils'
import { useToolbarGroupContext } from '../group/ToolbarGroupContext'
import type { ToolbarRootState } from '../root/ToolbarRoot'
import { useToolbarRootContext } from '../root/ToolbarRootContext'
import type { ToolbarCompositeItem } from '../root/ToolbarRootContext'

export interface ToolbarButtonState extends ToolbarRootState {
  /**
   * Whether the component is disabled.
   */
  disabled: boolean
  /**
   * Whether the component remains focusable when disabled.
   */
  focusable: boolean
}

export interface ToolbarButtonProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ToolbarButtonState> {
  /**
   * When `true` the item is disabled.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * When `true` the item remains focusable when disabled.
   * @default true
   */
  focusableWhenDisabled?: boolean | undefined
}

/**
 * A button that can be used as-is or as a trigger for other components.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarButton(props: ToolbarButtonProps): JSX.Element {
  const rootContext = useToolbarRootContext()
  const groupContext = useToolbarGroupContext()

  const disabled = (): boolean =>
    Boolean(rootContext.disabled() || groupContext?.disabled() || props.disabled)
  const focusableWhenDisabled = (): boolean => props.focusableWhenDisabled ?? true
  const orientation = () => rootContext.orientation()
  const isNativeButton = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

  const [buttonElement, setButtonElement] = createSignal<HTMLElement | null>(null)

  const compositeItem: ToolbarCompositeItem = {
    element: () => buttonElement() ?? undefined,
    disabled: () => disabled() && !focusableWhenDisabled(),
  }

  createEffect(buttonElement, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerItem(compositeItem)
  })

  const behavior = createButtonBehavior({
    disabled,
    focusableWhenDisabled,
    nativeButton: isNativeButton,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : rootContext.getItemTabIndex(compositeItem),
    type: () =>
      props.type === 'button' || props.type === 'submit' || props.type === 'reset'
        ? props.type
        : undefined,
  })

  const state = (): ToolbarButtonState => ({
    get disabled() {
      return disabled()
    },
    get orientation() {
      return orientation()
    },
    get focusable() {
      return focusableWhenDisabled()
    },
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'focusableWhenDisabled',
    'type',
    'tabindex',
    'class',
    'style',
    'ref',
    'onClick',
    'onMouseDown',
    'onPointerDown',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToolbarButtonState) => JSX.Element)(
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
      type={behavior.type()}
      role={behavior.role()}
      disabled={behavior.disabled()}
      aria-disabled={behavior.ariaDisabled()}
      data-disabled={behavior.dataDisabled()}
      data-orientation={orientation()}
      data-focusable={focusableWhenDisabled() ? '' : undefined}
      tabindex={behavior.tabIndex()}
      {...rest}
      ref={[props.ref, (el) => setButtonElement(el as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={(event) => {
        if (untrack(disabled)) {
          event.preventDefault()
          ensureBaseUIEvent(event).preventBaseUIHandler()
          return
        }
        // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
        behavior.handleClick(event, (ev) => {
          if (props.onClick) {
            callHandler(ensureBaseUIEvent(ev), props.onClick)
          }
        })
      }}
      onMouseDown={(event) => {
        if (untrack(disabled)) {
          ensureBaseUIEvent(event).preventBaseUIHandler()
          return
        }
        if (props.onMouseDown) {
          callHandler(ensureBaseUIEvent(event), props.onMouseDown)
        }
      }}
      onPointerDown={(event) => {
        if (untrack(disabled)) {
          event.preventDefault()
          ensureBaseUIEvent(event).preventBaseUIHandler()
          return
        }
        if (props.onPointerDown) {
          callHandler(ensureBaseUIEvent(event), props.onPointerDown)
        }
      }}
      onKeyDown={(event) => {
        if (untrack(disabled)) {
          behavior.handleKeyDown(event)
          ensureBaseUIEvent(event).preventBaseUIHandler()
          return
        }
        composeHandlers(props.onKeyDown, behavior.handleKeyDown)(event)
      }}
      onKeyUp={(event) => {
        if (untrack(disabled)) {
          ensureBaseUIEvent(event).preventBaseUIHandler()
          return
        }
        composeHandlers(props.onKeyUp, behavior.handleKeyUp)(event)
      }}
    />
  )
}

export namespace ToolbarButton {
  export type State = ToolbarButtonState
  export type Props = ToolbarButtonProps
}
