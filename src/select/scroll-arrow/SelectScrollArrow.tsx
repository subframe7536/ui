import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, onCleanup, omit, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectScrollArrowState extends Record<string, unknown> {
  direction: 'up' | 'down'
  visible: boolean
  side: Side
  align: Align
}

export interface SelectScrollArrowProps extends BaseUIComponentProps<
  'div',
  SelectScrollArrowState
> {
  /**
   * Whether to keep the HTML element in the DOM while the arrow is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

interface InternalSelectScrollArrowProps extends SelectScrollArrowProps {
  direction: 'up' | 'down'
}

const SCROLL_STEP_PX = 8
const SCROLL_INTERVAL_MS = 40

/**
 * Shared scroll arrow implementation for `Select.ScrollUpArrow` and `Select.ScrollDownArrow`.
 */
export function SelectScrollArrow(props: InternalSelectScrollArrowProps): JSX.Element {
  const ctx = useSelectContext()
  const [visible, setVisible] = createSignal(false)

  let timerId: ReturnType<typeof setTimeout> | undefined
  let lastPointerX: number | undefined
  let lastPointerY: number | undefined

  function getScrollContainer(): HTMLElement | undefined {
    return untrack(ctx.listElement) ?? untrack(ctx.popupElement)
  }

  function computeVisible(container: HTMLElement | undefined): boolean {
    if (!container) {
      return false
    }
    const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight)
    if (maxScrollTop <= 0) {
      return false
    }
    if (props.direction === 'up') {
      return container.scrollTop > 0.5
    }
    return container.scrollTop < maxScrollTop - 0.5
  }

  function syncVisibility() {
    const container = getScrollContainer()
    setVisible(computeVisible(container))
  }

  function stopAutoScroll() {
    if (timerId !== undefined) {
      clearTimeout(timerId)
      timerId = undefined
    }
  }

  function stepScroll() {
    timerId = undefined
    const container = getScrollContainer()
    if (!container) {
      setVisible(false)
      return
    }
    const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight)
    if (maxScrollTop <= 0) {
      setVisible(false)
      return
    }

    if (props.direction === 'up') {
      const next = container.scrollTop - SCROLL_STEP_PX
      if (next <= 1) {
        container.scrollTop = 0
        setVisible(false)
        return
      }
      container.scrollTop = next
    } else {
      const next = container.scrollTop + SCROLL_STEP_PX
      if (next >= maxScrollTop - 1) {
        container.scrollTop = maxScrollTop
        setVisible(false)
        return
      }
      container.scrollTop = next
    }

    syncVisibility()
    if (untrack(visible)) {
      timerId = setTimeout(stepScroll, SCROLL_INTERVAL_MS)
    }
  }

  function startAutoScroll() {
    if (timerId !== undefined) {
      return
    }
    const container = getScrollContainer()
    if (!container || container.scrollHeight <= container.clientHeight) {
      return
    }
    timerId = setTimeout(stepScroll, SCROLL_INTERVAL_MS)
  }

  createEffect(
    () => ({
      isOpen: ctx.open(),
      container: ctx.listElement() ?? ctx.popupElement(),
    }),
    ({ isOpen, container }) => {
      if (!isOpen || !container) {
        stopAutoScroll()
        setVisible(false)
        return
      }
      syncVisibility()
      const releaseScroll = attachEventListener(container, 'scroll', syncVisibility)
      let resizeObserver: ResizeObserver | undefined
      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(syncVisibility)
        resizeObserver.observe(container)
      }
      return () => {
        releaseScroll()
        resizeObserver?.disconnect()
        stopAutoScroll()
      }
    },
  )

  onCleanup(() => {
    stopAutoScroll()
  })

  const shouldRender = () => Boolean(props.keepMounted) || visible()

  const state = (): SelectScrollArrowState => ({
    direction: props.direction,
    visible: visible(),
    side: ctx.side(),
    align: ctx.align(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:absolute;${userStyle}`
    }
    return {
      position: 'absolute',
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'direction',
    'keepMounted',
    'render',
    'class',
    'style',
    'children',
    'onMouseMove',
    'onPointerLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectScrollArrowState) => JSX.Element)(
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
        aria-hidden="true"
        data-direction={props.direction}
        data-visible={visible() ? '' : undefined}
        data-side={ctx.side()}
        data-align={ctx.align()}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onMouseMove={composeHandlers(props.onMouseMove, (event) => {
          if (
            event.movementX === 0 &&
            event.movementY === 0 &&
            lastPointerX === event.clientX &&
            lastPointerY === event.clientY
          ) {
            return
          }
          lastPointerX = event.clientX
          lastPointerY = event.clientY
          startAutoScroll()
        })}
        onPointerLeave={composeHandlers(props.onPointerLeave, () => {
          stopAutoScroll()
          lastPointerX = undefined
          lastPointerY = undefined
        })}
      >
        {props.children ?? (props.direction === 'up' ? '▲' : '▼')}
      </Render>
    </Show>
  )
}
