import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import { createCompositeNavigation } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  Orientation as BaseOrientation,
  RenderElementProps,
} from '../../internals/types'

import { ToolbarRootContextProvider } from './ToolbarRootContext'
import type { ToolbarCompositeItem, ToolbarRootContextValue } from './ToolbarRootContext'

function isElementDisabled(element: HTMLElement): boolean {
  return element.hasAttribute('disabled') || element.getAttribute('aria-disabled') === 'true'
}

function isNativeInput(
  element: EventTarget | null,
): element is HTMLElement & (HTMLInputElement | HTMLTextAreaElement) {
  if (!(element instanceof HTMLElement)) {
    return false
  }
  if (element.tagName === 'TEXTAREA') {
    return true
  }
  if (element.tagName === 'INPUT') {
    try {
      return (
        (element as HTMLInputElement).selectionStart !== undefined &&
        (element as HTMLInputElement).selectionStart !== null
      )
    } catch {
      return false
    }
  }
  return false
}

export interface ToolbarRootItemMetadata {
  disabled: boolean
  focusableWhenDisabled: boolean
}

export type ToolbarRootOrientation = BaseOrientation

export interface ToolbarRootState extends Record<string, unknown> {
  /**
   * Whether the component is disabled.
   */
  disabled: boolean
  /**
   * The component orientation.
   */
  orientation: ToolbarRoot.Orientation
}

export interface ToolbarRootProps extends BaseUIComponentProps<'div', ToolbarRootState> {
  /**
   * Whether the toolbar is disabled.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * The orientation of the toolbar.
   * @default 'horizontal'
   */
  orientation?: ToolbarRoot.Orientation | undefined
  /**
   * If `true`, using keyboard navigation will wrap focus to the other end of the toolbar once the end is reached.
   *
   * @default true
   */
  loopFocus?: boolean | undefined
}

/**
 * A container for grouping a set of controls, such as buttons, toggle groups, or menus.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarRoot(props: ToolbarRootProps): JSX.Element {
  const direction = useDirection()

  const disabled = (): boolean => Boolean(props.disabled)
  const loopFocus = (): boolean => props.loopFocus ?? true
  const orientation = (): ToolbarRootOrientation => props.orientation ?? 'horizontal'

  const [rootElement, setRootElement] = createSignal<HTMLDivElement | null>(null)

  const composite = createCompositeNavigation<ToolbarCompositeItem>({
    orientation,
    direction,
    loop: loopFocus,
    manageFocus: () => true,
  })

  const setActiveItem = (item: ToolbarCompositeItem): void => {
    const index = untrack(composite.items).indexOf(item)
    if (index >= 0) {
      composite.setActiveIndex(index)
    }
  }

  const handleFocusIn = (event: FocusEvent): void => {
    const root = untrack(rootElement)
    const target = event.target
    if (!root || !(target instanceof Node)) {
      return
    }

    const list = untrack(composite.items)
    const focusedIndex = list.findIndex((item) => {
      const el = untrack(item.element)
      return el === target || Boolean(el?.contains(target))
    })

    if (focusedIndex !== -1) {
      composite.setActiveIndex(focusedIndex)
    }

    if (isNativeInput(target)) {
      try {
        target.setSelectionRange(0, target.value.length)
      } catch {
        // Ignore inputs that do not support text selection ranges.
      }
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return
    }

    const target = event.target
    if (isNativeInput(target) && !isElementDisabled(target)) {
      if (event.key === 'Home' || event.key === 'End') {
        return
      }

      const selectionStart = target.selectionStart
      const selectionEnd = target.selectionEnd
      const textContent = target.value

      // Return to native textbox behavior when there is an active text selection.
      if (
        selectionStart === undefined ||
        selectionStart === null ||
        selectionStart !== selectionEnd
      ) {
        return
      }

      const isRtl = untrack(direction) === 'rtl'
      const currentOrientation = untrack(orientation)
      const horizontalForwardKey = isRtl ? 'ArrowLeft' : 'ArrowRight'
      const horizontalBackwardKey = isRtl ? 'ArrowRight' : 'ArrowLeft'
      const forwardKey = currentOrientation === 'vertical' ? 'ArrowDown' : horizontalForwardKey
      const backwardKey = currentOrientation === 'vertical' ? 'ArrowUp' : horizontalBackwardKey

      // Arrow-ing forward and not in the last position of the text.
      if (event.key !== backwardKey && selectionStart < textContent.length) {
        return
      }
      // Arrow-ing backward and not in the first position of the text.
      if (event.key !== forwardKey && selectionStart > 0) {
        return
      }
    }

    if (target instanceof Node) {
      const list = untrack(composite.items)
      const targetIndex = list.findIndex((item) => {
        const el = untrack(item.element)
        return el === target || Boolean(el?.contains(target))
      })
      if (targetIndex !== -1 && targetIndex !== untrack(composite.activeIndex)) {
        composite.setActiveIndex(targetIndex)
      }
    }

    composite.handleKeyDown(event)
  }

  const state = (): ToolbarRootState => ({
    get disabled() {
      return disabled()
    },
    get orientation() {
      return orientation()
    },
  })

  const contextValue: ToolbarRootContextValue = {
    disabled,
    orientation,
    registerItem: composite.registerItem,
    getItemTabIndex: composite.getItemTabIndex,
    setActiveItem,
  }

  const rest = omit(
    props,
    'disabled',
    'loopFocus',
    'orientation',
    'render',
    'class',
    'style',
    'ref',
    'onFocusIn',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToolbarRootState) => JSX.Element)(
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
    <ToolbarRootContextProvider value={contextValue}>
      <Render
        role="toolbar"
        aria-orientation={orientation()}
        data-orientation={orientation()}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => setRootElement(el as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onFocusIn={composeHandlers(props.onFocusIn, handleFocusIn)}
        onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
      />
    </ToolbarRootContextProvider>
  )
}

export namespace ToolbarRoot {
  export type ItemMetadata = ToolbarRootItemMetadata
  export type Orientation = ToolbarRootOrientation
  export type State = ToolbarRootState
  export type Props = ToolbarRootProps
}
