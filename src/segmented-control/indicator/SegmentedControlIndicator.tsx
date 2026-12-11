import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { SegmentedControlOrientation } from '../root/SegmentedControlRoot'
import { useSegmentedControlRootContext } from '../root/SegmentedControlRootContext'

import * as SegmentedControlIndicatorCssVars from './SegmentedControlIndicatorCssVars'

export type SegmentedControlActivationDirection = 'left' | 'right' | 'up' | 'down' | 'none'

export interface SegmentedControlIndicatorState extends Record<string, unknown> {
  /**
   * The checked item's value, or `null` when nothing is checked.
   */
  value: string | null
  /**
   * Which way the items run.
   */
  orientation: SegmentedControlOrientation
  /**
   * Which way the checked item last moved on screen, or `'none'` before it first moves.
   */
  direction: SegmentedControlActivationDirection
  /**
   * Whether the indicator currently has a measured position and size.
   */
  visible: boolean
}

export interface SegmentedControlIndicatorProps extends BaseUIComponentProps<
  'span',
  SegmentedControlIndicatorState
> {
  /**
   * Whether the indicator follows the item under the pointer, and returns to the
   * checked item when the pointer leaves the control.
   * @default false
   */
  followHover?: boolean | undefined
}

interface IndicatorBox {
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
}

function boxesEqual(a: IndicatorBox | null, b: IndicatorBox | null): boolean {
  if (a === b) {
    return true
  }
  if (!a || !b) {
    return false
  }
  return (
    a.left === b.left &&
    a.right === b.right &&
    a.top === b.top &&
    a.bottom === b.bottom &&
    a.width === b.width &&
    a.height === b.height
  )
}

function measureBox(item: HTMLElement, list: HTMLElement): IndicatorBox {
  const win = item.ownerDocument.defaultView ?? window
  const itemCss = win.getComputedStyle(item)
  let width = Number.parseFloat(itemCss.width) || 0
  let height = Number.parseFloat(itemCss.height) || 0

  if (Math.round(width) !== item.offsetWidth || Math.round(height) !== item.offsetHeight) {
    width = item.offsetWidth
    height = item.offsetHeight
  }

  const itemRect = item.getBoundingClientRect()
  const listRect = list.getBoundingClientRect()

  if (width === 0 && itemRect.width > 0) {
    width = itemRect.width
  }
  if (height === 0 && itemRect.height > 0) {
    height = itemRect.height
  }

  const listCss = win.getComputedStyle(list)
  let listWidth = Number.parseFloat(listCss.width) || 0
  let listHeight = Number.parseFloat(listCss.height) || 0
  if (Math.round(listWidth) !== list.offsetWidth || Math.round(listHeight) !== list.offsetHeight) {
    listWidth = list.offsetWidth
    listHeight = list.offsetHeight
  }

  const scaleX = listWidth > 0 && listRect.width > 0 ? listRect.width / listWidth : 1
  const scaleY = listHeight > 0 && listRect.height > 0 ? listRect.height / listHeight : 1

  const left = (itemRect.left - listRect.left) / scaleX + list.scrollLeft - list.clientLeft
  const top = (itemRect.top - listRect.top) / scaleY + list.scrollTop - list.clientTop
  const containerWidth = list.scrollWidth || listRect.width
  const containerHeight = list.scrollHeight || listRect.height
  const right = Math.max(0, containerWidth - left - width)
  const bottom = Math.max(0, containerHeight - top - height)

  return { left, right, top, bottom, width, height }
}

function directionBetween(
  from: { left: number; top: number } | undefined,
  to: { left: number; top: number } | undefined,
  orientation: SegmentedControlOrientation,
): SegmentedControlActivationDirection {
  if (!from || !to) {
    return 'none'
  }
  const [a, b] = orientation === 'vertical' ? [from.top, to.top] : [from.left, to.left]
  if (b === a) {
    return 'none'
  }
  if (orientation === 'vertical') {
    return b > a ? 'down' : 'up'
  }
  return b > a ? 'right' : 'left'
}

/**
 * A visual indicator that sits behind the checked item (or the hovered item when
 * `followHover` is enabled) and exposes `--segmented-control-indicator-*` CSS variables.
 * Renders a `<span>` element.
 */
export function SegmentedControlIndicator(props: SegmentedControlIndicatorProps): JSX.Element {
  const root = useSegmentedControlRootContext()

  const [box, setBox] = createSignal<IndicatorBox | null>(null, { equals: boxesEqual })
  const [direction, setDirection] = createSignal<SegmentedControlActivationDirection>('none')
  const [hoveredItem, setHoveredItem] = createSignal<HTMLElement | null>(null)

  let previousValue: string | null = untrack(root.value)
  let previousRect: { left: number; top: number } | undefined

  const measure = (): void => {
    const list = untrack(root.rootElement)
    if (!list) {
      setBox(null)
      return
    }

    if (typeof list.checkVisibility === 'function' && list.checkVisibility() === false) {
      return
    }

    const hovered = untrack(() => (props.followHover ? hoveredItem() : null))
    const currentValue = untrack(root.value)
    const activeItem =
      currentValue !== null ? untrack(() => root.getItemElement(currentValue)) : undefined
    const target = hovered && list.contains(hovered) ? hovered : activeItem

    if (!target) {
      setBox(null)
      return
    }

    setBox(measureBox(target, list))
  }

  createEffect(
    () => ({
      value: root.value(),
      orientation: root.orientation(),
      items: root.items(),
      rootEl: root.rootElement(),
      hovered: props.followHover ? hoveredItem() : null,
    }),
    ({ value, orientation }) => {
      const nextEl = value !== null ? untrack(() => root.getItemElement(value)) : undefined
      const nextRect = nextEl?.getBoundingClientRect()

      if (value !== previousValue) {
        const prevVal = previousValue
        const prevEl = prevVal !== null ? untrack(() => root.getItemElement(prevVal)) : undefined
        const fromRect = prevEl?.getBoundingClientRect() ?? previousRect
        setDirection(directionBetween(fromRect, nextRect, orientation))
        previousValue = value
      }

      if (nextRect) {
        previousRect = { left: nextRect.left, top: nextRect.top }
      } else if (value === null) {
        previousRect = undefined
      }

      untrack(measure)
    },
  )

  createEffect(
    () => [root.rootElement(), root.items()] as const,
    ([listEl]) => {
      if (!listEl) {
        return
      }

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => untrack(measure)) : null

      if (resizeObserver) {
        resizeObserver.observe(listEl)
        for (const itemEl of listEl.querySelectorAll('[role="radio"]')) {
          resizeObserver.observe(itemEl)
        }
      }

      const mutationObserver =
        typeof MutationObserver !== 'undefined'
          ? new MutationObserver(() => untrack(measure))
          : null

      const docEl = listEl.ownerDocument?.documentElement
      if (mutationObserver && docEl) {
        mutationObserver.observe(docEl, { attributeFilter: ['dir'], subtree: true })
      }

      return () => {
        resizeObserver?.disconnect()
        mutationObserver?.disconnect()
      }
    },
  )

  const clearHoveredItem = (): void => {
    setHoveredItem(null)
  }

  createEffect(
    () => [root.rootElement(), Boolean(props.followHover)] as const,
    ([listEl, followHover]) => {
      if (!listEl || !followHover) {
        setHoveredItem(null)
        return
      }

      const onPointerOver = (event: PointerEvent): void => {
        if (event.pointerType === 'touch') {
          return
        }
        const target = event.target instanceof Element ? event.target : null
        const item = target?.closest<HTMLElement>('[role="radio"]')
        if (item && listEl.contains(item) && !item.matches('[disabled], [aria-disabled="true"]')) {
          setHoveredItem(item)
        }
      }

      const stopOver = attachEventListener(listEl, 'pointerover', onPointerOver)
      const stopLeave = attachEventListener(listEl, 'pointerleave', clearHoveredItem)

      return () => {
        stopOver()
        stopLeave()
      }
    },
  )

  const visible = (): boolean => box() !== null

  const baseStyle = (): JSX.CSSProperties | undefined => {
    const current = box()
    if (!current) {
      return undefined
    }
    return {
      [SegmentedControlIndicatorCssVars.left]: `${current.left}px`,
      [SegmentedControlIndicatorCssVars.right]: `${current.right}px`,
      [SegmentedControlIndicatorCssVars.top]: `${current.top}px`,
      [SegmentedControlIndicatorCssVars.bottom]: `${current.bottom}px`,
      [SegmentedControlIndicatorCssVars.width]: `${current.width}px`,
      [SegmentedControlIndicatorCssVars.height]: `${current.height}px`,
    }
  }

  const state: SegmentedControlIndicatorState = {
    get value() {
      return root.value()
    },
    get orientation() {
      return root.orientation()
    },
    get direction() {
      return direction()
    },
    get visible() {
      return visible()
    },
  }

  const rest = omit(props, 'followHover', 'ref')

  return (
    <Render
      defaultTag="span"
      state={state}
      role="presentation"
      data-orientation={root.orientation()}
      data-activation-direction={direction()}
      data-visible={visible()}
      {...rest}
      ref={props.ref}
      baseStyle={baseStyle()}
    />
  )
}

export namespace SegmentedControlIndicator {
  export type Direction = SegmentedControlActivationDirection
  export type State = SegmentedControlIndicatorState
  export type Props = SegmentedControlIndicatorProps
}
