import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { For, Show, createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed, getActiveElement } from '../../internals/overlay/dom'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { useToastProviderContext } from '../provider/ToastProviderContext'
import { isFocusVisible } from '../utils/focusVisible'
import * as ToastViewportCssVars from './ToastViewportCssVars'

const VISUALLY_HIDDEN_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: '0',
  left: '0',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  'white-space': 'nowrap',
  border: '0',
}

export interface ToastViewportState extends Record<string, unknown> {
  /**
   * Whether toasts are expanded in the viewport.
   */
  expanded: boolean
}

export interface ToastViewportProps extends BaseUIComponentProps<'div', ToastViewportState> {}

/**
 * A container viewport for toasts.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastViewport(props: ToastViewportProps): JSX.Element {
  const ctx = useToastProviderContext()
  const windowFocusTimeout = createTimeout()

  const [el, setEl] = createSignal<HTMLDivElement | null>(null)

  let markedReadyForMouseLeave = false
  let touchActive = false

  const frontmostHeight = createMemo(() => ctx.toasts()[0]?.height)
  const hasTransitioningToasts = createMemo(() =>
    ctx.toasts().some((toast) => toast.transitionStatus === 'ending'),
  )
  const highPriorityToasts = createMemo(() =>
    ctx.toasts().filter((toast) => toast.priority === 'high'),
  )

  createEffect(el, (node) => {
    ctx.setViewport(node)
    return () => {
      if (untrack(ctx.viewport) === node) {
        ctx.setViewport(null)
      }
    }
  })

  // Track window blur/focus, document visibilitychange, F6 hotkey, and outside touch pointerdown.
  createEffect(
    () => [el(), ctx.isEmpty()] as const,
    ([viewport, isEmpty]) => {
      if (!viewport) {
        return
      }

      const doc = viewport.ownerDocument
      const win = doc.defaultView ?? window

      function handleGlobalKeyDown(event: KeyboardEvent) {
        if (event.key !== 'F6' || event.defaultPrevented) {
          return
        }

        event.preventDefault()
        ctx.setPrevFocusElement(getActiveElement(doc) as HTMLElement | null)
        viewport?.focus({ preventScroll: true })
      }

      function handleWindowBlur(event: FocusEvent) {
        const target = event.composedPath()[0] ?? event.target
        if (target !== win) {
          return
        }

        windowFocusTimeout.clear()
        ctx.setIsWindowFocused(false)
        ctx.pauseTimers()
      }

      function handleWindowFocus(event: FocusEvent) {
        if (event.relatedTarget) {
          return
        }

        windowFocusTimeout.start(0, () => {
          ctx.setIsWindowFocused(true)
          if (!ctx.isExpandedOrOutOfFocusNow()) {
            ctx.resumeTimers()
          }
        })
      }

      function handleVisibilityChange() {
        if (doc.visibilityState === 'hidden') {
          windowFocusTimeout.clear()
          ctx.setIsDocumentVisible(false)
          ctx.pauseTimers()
        } else {
          ctx.setIsDocumentVisible(true)
          if (!ctx.isExpandedOrOutOfFocusNow()) {
            ctx.resumeTimers()
          }
        }
      }

      win.addEventListener('blur', handleWindowBlur, true)
      win.addEventListener('focus', handleWindowFocus, true)
      doc.addEventListener('visibilitychange', handleVisibilityChange)
      if (!isEmpty) {
        win.addEventListener('keydown', handleGlobalKeyDown)
        doc.addEventListener('pointerdown', ctx.handleDocumentPointerDown, true)
      }

      return () => {
        win.removeEventListener('blur', handleWindowBlur, true)
        win.removeEventListener('focus', handleWindowFocus, true)
        doc.removeEventListener('visibilitychange', handleVisibilityChange)
        if (!isEmpty) {
          win.removeEventListener('keydown', handleGlobalKeyDown)
          doc.removeEventListener('pointerdown', ctx.handleDocumentPointerDown, true)
        }
      }
    },
  )

  function flushMouseLeave() {
    const hasEndingToasts = untrack(() =>
      ctx.toasts().some((toast) => toast.transitionStatus === 'ending'),
    )

    if (hasEndingToasts || touchActive || !markedReadyForMouseLeave) {
      return
    }

    ctx.setHovering(false)
    if (!ctx.isExpandedOrOutOfFocusNow()) {
      ctx.resumeTimers()
    }
    markedReadyForMouseLeave = false
  }

  createEffect(hasTransitioningToasts, () => {
    flushMouseLeave()
  })

  function handleMouseEnter() {
    ctx.pauseTimers()
    ctx.setHovering(true)
    markedReadyForMouseLeave = false
  }

  function handleMouseLeave() {
    markedReadyForMouseLeave = true
    flushMouseLeave()
  }

  createEffect(
    () => [ctx.expanded(), el()] as const,
    ([expanded, viewport]) => {
      if (!expanded || !viewport) {
        return
      }

      const doc = viewport.ownerDocument
      function handleDocumentMouseOver(event: MouseEvent) {
        const target = (event.composedPath()[0] ?? event.target) as Node | null
        if (untrack(ctx.hovering) && (!target || !containsComposed(viewport!, target))) {
          handleMouseLeave()
        }
      }

      doc.addEventListener('mouseover', handleDocumentMouseOver, true)
      return () => {
        doc.removeEventListener('mouseover', handleDocumentMouseOver, true)
      }
    },
  )

  function handleFocusGuard(event: FocusEvent) {
    const vp = untrack(ctx.viewport)
    const firstFocusableToast =
      event.relatedTarget === vp
        ? untrack(() =>
            ctx.toasts().find((toast) => toast.transitionStatus !== 'ending' && !toast.limited),
          )
        : undefined

    if (firstFocusableToast) {
      ctx.getToastElement(firstFocusableToast.id)?.focus()
    } else {
      ctx.restoreFocusToPrevElement()
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.defaultPrevented) {
      return
    }

    const isF6 = event.key === 'F6'
    if (isF6) {
      event.stopPropagation()
    }

    const target = event.composedPath()[0] ?? event.target
    if (
      (isF6 || (event.key === 'Tab' && event.shiftKey && target === untrack(ctx.viewport))) &&
      untrack(ctx.prevFocusElement) &&
      ctx.restoreFocusToPrevElement()
    ) {
      event.preventDefault()
    }
  }

  function handlePointerDown(event: PointerEvent) {
    if (event.pointerType === 'touch') {
      touchActive = true
    }
  }

  function handlePointerEnd(event: PointerEvent) {
    if (event.pointerType !== 'touch') {
      return
    }

    touchActive = false
    flushMouseLeave()
  }

  function handleFocus() {
    if (untrack(ctx.focused)) {
      return
    }

    const vp = untrack(ctx.viewport)
    if (!vp) {
      return
    }

    const activeEl = getActiveElement(vp.ownerDocument)
    if (activeEl && containsComposed(vp, activeEl) && isFocusVisible(activeEl)) {
      ctx.setFocused(true)
      ctx.pauseTimers()
    }
  }

  function handleBlur(event: FocusEvent) {
    const vp = untrack(ctx.viewport)
    const related = event.relatedTarget as Node | null
    if (!untrack(ctx.focused) || (vp && related && containsComposed(vp, related))) {
      return
    }

    ctx.setFocused(false)
    if (!ctx.isExpandedOrOutOfFocusNow()) {
      ctx.resumeTimers()
    }
  }

  const state = (): ToastViewportState => ({
    expanded: ctx.expanded(),
  })

  const renderState: ToastViewportState = {
    get expanded() {
      return ctx.expanded()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const heightVal = frontmostHeight()
    const baseStyle: JSX.CSSProperties = heightVal
      ? { [ToastViewportCssVars.frontmostHeight]: `${heightVal}px` }
      : {}
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const prefix = heightVal ? `${ToastViewportCssVars.frontmostHeight}:${heightVal}px;` : ''
      return `${prefix}${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'children',
    'onMouseEnter',
    'onMouseMove',
    'onMouseLeave',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onClick',
    'onPointerDown',
    'onPointerUp',
    'onPointerCancel',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToastViewportState) => JSX.Element)(
          p as Record<string, unknown>,
          renderState,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  const showFocusGuard = () => !ctx.isEmpty() && Boolean(ctx.prevFocusElement())

  const renderFocusGuard = () => (
    <Show when={showFocusGuard()}>
      <span
        tabindex={0}
        role="button"
        aria-hidden="true"
        data-base-ui-focus-guard=""
        style={VISUALLY_HIDDEN_STYLE}
        onFocus={handleFocusGuard}
      />
    </Show>
  )

  return (
    <>
      {renderFocusGuard()}
      <Render
        tabindex={-1}
        role="region"
        aria-live="polite"
        aria-atomic="false"
        aria-relevant="additions text"
        aria-label="Notifications"
        data-expanded={ctx.expanded() ? '' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onMouseEnter={composeHandlers(props.onMouseEnter, handleMouseEnter)}
        onMouseMove={composeHandlers(props.onMouseMove, handleMouseEnter)}
        onMouseLeave={composeHandlers(props.onMouseLeave, handleMouseLeave)}
        onFocus={composeHandlers(props.onFocus, handleFocus)}
        onBlur={composeHandlers(props.onBlur, handleBlur)}
        onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
        onClick={composeHandlers(props.onClick, handleFocus)}
        onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
        onPointerUp={composeHandlers(props.onPointerUp, handlePointerEnd)}
        onPointerCancel={composeHandlers(props.onPointerCancel, handlePointerEnd)}
      >
        {renderFocusGuard()}
        {props.children}
        {renderFocusGuard()}
      </Render>
      <Show when={!ctx.focused() && highPriorityToasts().length > 0}>
        <div style={VISUALLY_HIDDEN_STYLE}>
          <For each={highPriorityToasts()}>
            {(toast) => (
              <div role="alert" aria-atomic="true">
                <div>{toast.title}</div>
                <div>{toast.description}</div>
              </div>
            )}
          </For>
        </div>
      </Show>
    </>
  )
}

export namespace ToastViewport {
  export type State = ToastViewportState
  export type Props = ToastViewportProps
}
