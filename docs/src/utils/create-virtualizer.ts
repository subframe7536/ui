import {
  Virtualizer,
  elementScroll,
  observeElementOffset,
  observeElementRect,
} from '@tanstack/virtual-core'
import type { VirtualItem, VirtualizerOptions } from '@tanstack/virtual-core'
import type { Accessor } from 'solid-js'
import { createEffect, createSignal, createStore, flush, onSettled, reconcile } from 'solid-js'

export interface CreateVirtualizerOptions<TScrollElement extends HTMLElement = HTMLElement> {
  count: () => number
  getScrollElement: () => TScrollElement | null | undefined
  estimateSize: (index: number) => number
  getItemKey?: (index: number) => string | number | bigint
  enabled?: () => boolean
  overscan?: number
  paddingStart?: number
  paddingEnd?: number
  scrollPaddingStart?: number
  scrollPaddingEnd?: number
}

export interface VirtualizerHandle<
  TScrollElement extends HTMLElement = HTMLElement,
  TItemElement extends HTMLElement = HTMLElement,
> {
  readonly virtualItems: ReadonlyArray<VirtualItem>
  readonly totalSize: Accessor<number>
  readonly count: Accessor<number>
  measure: () => void
  measureElement: (element: TItemElement | null | undefined) => void
  scrollToIndex: Virtualizer<TScrollElement, TItemElement>['scrollToIndex']
}

export function createVirtualizer<
  TScrollElement extends HTMLElement = HTMLElement,
  TItemElement extends HTMLElement = HTMLElement,
>(
  options: CreateVirtualizerOptions<TScrollElement>,
): VirtualizerHandle<TScrollElement, TItemElement> {
  const [mounted, setMounted] = createSignal(false)
  const [virtualItems, setVirtualItems] = createStore<Array<VirtualItem>>([])
  const [totalSize, setTotalSize] = createSignal(0)

  let applyingOptions = false
  let active = true

  const publish = (source: Virtualizer<TScrollElement, TItemElement>): void => {
    if (!active) {
      return
    }
    setVirtualItems(reconcile(source.getVirtualItems(), 'index'))
    setTotalSize(source.getTotalSize())
  }

  const virtualizer = new Virtualizer<TScrollElement, TItemElement>({
    count: 0,
    estimateSize: () => 0,
    getScrollElement: () => null,
    observeElementOffset,
    observeElementRect,
    scrollToFn: elementScroll,
  })

  createEffect(
    () => {
      const enabled = options.enabled ? options.enabled() : true
      const count = enabled ? options.count() : 0
      const scrollElement = mounted() ? (options.getScrollElement() ?? null) : null
      const keys = options.getItemKey
        ? Array.from({ length: count }, (_, index) => options.getItemKey!(index))
        : null
      return { count, scrollElement, isMounted: mounted(), keys }
    },
    ({ count, scrollElement, isMounted, keys }) => {
      const nextOptions: VirtualizerOptions<TScrollElement, TItemElement> = {
        count,
        getScrollElement: () => scrollElement,
        estimateSize: options.estimateSize,
        getItemKey: keys ? (index) => keys[index] ?? index : (index) => index,
        overscan: options.overscan,
        paddingStart: options.paddingStart,
        paddingEnd: options.paddingEnd,
        scrollPaddingStart: options.scrollPaddingStart,
        scrollPaddingEnd: options.scrollPaddingEnd,
        observeElementRect,
        observeElementOffset,
        scrollToFn: elementScroll,
        indexAttribute: 'data-index',
        onChange: (source) => {
          if (!applyingOptions) {
            publish(source)
          }
        },
      }

      applyingOptions = true
      try {
        virtualizer.setOptions(nextOptions)
        if (isMounted) {
          virtualizer._willUpdate()
        }
      } finally {
        applyingOptions = false
      }
      publish(virtualizer)
    },
  )

  onSettled(() => {
    const cleanup = virtualizer._didMount()
    let live = true

    queueMicrotask(() => {
      if (!live) {
        return
      }
      flush(() => setMounted(true))
      flush(() => publish(virtualizer))
    })

    return () => {
      live = false
      active = false
      cleanup()
    }
  })

  return {
    virtualItems,
    totalSize,
    count: options.count,
    measure: () => {
      virtualizer.measure()
      publish(virtualizer)
    },
    measureElement: (element) => {
      if (element) {
        virtualizer.measureElement(element)
      }
    },
    scrollToIndex: (index, scrollOptions) => {
      virtualizer.scrollToIndex(index, scrollOptions)
    },
  }
}
