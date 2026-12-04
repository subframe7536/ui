import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { ensureBaseUIEvent } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { callHandler } from '../../internals/utils'
import { useToolbarGroupContext } from '../group/ToolbarGroupContext'
import type { ToolbarRootState } from '../root/ToolbarRoot'
import { useToolbarRootContext } from '../root/ToolbarRootContext'
import type { ToolbarCompositeItem } from '../root/ToolbarRootContext'

function serializeDefaultValue(value: unknown): string | undefined {
  return value === undefined || value === null ? undefined : String(value)
}

export interface ToolbarInputState extends ToolbarRootState {
  /**
   * Whether the component is disabled.
   */
  disabled: boolean
  /**
   * Whether the component remains focusable when disabled.
   */
  focusable: boolean
}

export interface ToolbarInputProps extends BaseUIComponentProps<'input', ToolbarInputState> {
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
  /**
   * The default value of the input. Use when uncontrolled.
   */
  defaultValue?: ElementPropsOf<'input'>['value'] | undefined
}

/**
 * A native input element that integrates with Toolbar keyboard navigation.
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarInput(props: ToolbarInputProps): JSX.Element {
  const rootContext = useToolbarRootContext()
  const groupContext = useToolbarGroupContext()

  const disabled = (): boolean =>
    Boolean(rootContext.disabled() || groupContext?.disabled() || props.disabled)
  const focusableWhenDisabled = (): boolean => props.focusableWhenDisabled ?? true
  const orientation = () => rootContext.orientation()

  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)

  const compositeItem: ToolbarCompositeItem = {
    element: () => inputElement() ?? undefined,
    disabled: () => disabled() && !focusableWhenDisabled(),
  }

  createEffect(inputElement, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerItem(compositeItem)
  })

  const assignRef = (el: HTMLInputElement): void => {
    setInputElement(el)

    if (untrack(() => props.value === undefined)) {
      const defaultVal = serializeDefaultValue(untrack(() => props.defaultValue))
      if (defaultVal !== undefined) {
        if ('defaultValue' in el) {
          el.defaultValue = defaultVal
        }
        el.value = defaultVal
      }
    }
  }

  const state = (): ToolbarInputState => ({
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

  const tabIndex = (): number | string =>
    typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
      ? props.tabindex
      : rootContext.getItemTabIndex(compositeItem)

  const rest = omit(
    props,
    'render',
    'disabled',
    'focusableWhenDisabled',
    'defaultValue',
    'tabindex',
    'class',
    'style',
    'ref',
    'onClick',
    'onPointerDown',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'input'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToolbarInputState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <input {...(p as ElementPropsOf<'input'>)} />
  }

  return (
    <Render
      aria-disabled={disabled() ? 'true' : undefined}
      data-disabled={disabled() ? '' : undefined}
      data-orientation={orientation()}
      data-focusable={focusableWhenDisabled() ? '' : undefined}
      tabindex={tabIndex()}
      {...rest}
      ref={[props.ref, assignRef]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={(event) => {
        if (disabled()) {
          event.preventDefault()
          return
        }
        if (props.onClick) {
          callHandler(ensureBaseUIEvent(event), props.onClick)
        }
      }}
      onPointerDown={(event) => {
        if (disabled()) {
          event.preventDefault()
          return
        }
        if (props.onPointerDown) {
          callHandler(ensureBaseUIEvent(event), props.onPointerDown)
        }
      }}
      onKeyDown={(event) => {
        if (disabled()) {
          if (event.key !== 'Tab') {
            event.preventDefault()
          }
          return
        }
        if (props.onKeyDown) {
          callHandler(ensureBaseUIEvent(event), props.onKeyDown)
        }
      }}
    />
  )
}

export namespace ToolbarInput {
  export type State = ToolbarInputState
  export type Props = ToolbarInputProps
}
