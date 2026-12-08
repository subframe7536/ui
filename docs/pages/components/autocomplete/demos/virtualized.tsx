import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'
import { For, Show, createEffect, createMemo, createSignal } from 'solid-js'

interface VirtualItem {
  key: number
  index: number
  start: number
  size: number
}

interface Virtualizer {
  options: { readonly count: number }
  getTotalSize: () => number
  getVirtualItems: () => Array<VirtualItem>
  scrollToIndex: (index: number, options?: { align?: 'start' | 'end' | 'auto' }) => void
  measure: () => void
  measureElement: (el: Element | null) => void
  handleScroll: () => void
}

function createVirtualList(config: {
  count: () => number
  getScrollElement: () => HTMLDivElement | null
  estimateSize: () => number
  overscan: number
  paddingStart: number
  paddingEnd: number
  scrollPaddingStart: number
  scrollPaddingEnd: number
}): Virtualizer {
  const [scrollTop, setScrollTop] = createSignal(0)
  const [viewportHeight, setViewportHeight] = createSignal(360)

  const itemSize = config.estimateSize()

  function getTotalSize() {
    const count = config.count()
    return count === 0 ? 0 : config.paddingStart + count * itemSize + config.paddingEnd
  }

  function measure() {
    const el = config.getScrollElement()
    if (!el) {
      return
    }
    if (el.clientHeight > 0) {
      setViewportHeight(el.clientHeight)
    }
    setScrollTop(el.scrollTop)
  }

  function handleScroll() {
    const el = config.getScrollElement()
    if (el) {
      setScrollTop(el.scrollTop)
    }
  }

  function scrollToIndex(index: number, opts?: { align?: 'start' | 'end' | 'auto' }) {
    const el = config.getScrollElement()
    const count = config.count()
    if (!el || count === 0) {
      return
    }

    const clamped = Math.max(0, Math.min(index, count - 1))
    const itemTop = config.paddingStart + clamped * itemSize
    const itemBottom = itemTop + itemSize
    const viewHeight = el.clientHeight || viewportHeight()
    const align = opts?.align ?? 'auto'

    let nextScrollTop = el.scrollTop
    if (align === 'start') {
      nextScrollTop = Math.max(0, itemTop - config.scrollPaddingStart)
    } else if (align === 'end') {
      nextScrollTop = Math.max(0, itemBottom - viewHeight + config.scrollPaddingEnd)
    } else if (itemTop < el.scrollTop + config.scrollPaddingStart) {
      nextScrollTop = Math.max(0, itemTop - config.scrollPaddingStart)
    } else if (itemBottom > el.scrollTop + viewHeight - config.scrollPaddingEnd) {
      nextScrollTop = Math.max(0, itemBottom - viewHeight + config.scrollPaddingEnd)
    }

    el.scrollTop = nextScrollTop
    setScrollTop(el.scrollTop)
  }

  const virtualItems = createMemo<Array<VirtualItem>>(() => {
    const count = config.count()
    if (count === 0) {
      return []
    }

    const top = Math.max(0, scrollTop() - config.paddingStart)
    const startIndex = Math.max(0, Math.floor(top / itemSize) - config.overscan)
    const endIndex = Math.min(
      count - 1,
      Math.ceil((top + viewportHeight()) / itemSize) + config.overscan,
    )

    const items: Array<VirtualItem> = []
    for (let i = startIndex; i <= endIndex; i += 1) {
      items.push({
        key: i,
        index: i,
        start: config.paddingStart + i * itemSize,
        size: itemSize,
      })
    }
    return items
  })

  return {
    options: {
      get count() {
        return config.count()
      },
    },
    getTotalSize,
    getVirtualItems: virtualItems,
    scrollToIndex,
    measure,
    measureElement: () => {},
    handleScroll,
  }
}

export function VirtualizedAutocompleteDemo(): JSX.Element {
  let virtualizer: Virtualizer | null = null

  return (
    <Autocomplete.Root
      virtualized
      items={virtualizedItems}
      openOnInputClick
      itemToStringValue={getItemLabel}
      onItemHighlighted={(item, { reason, index }) => {
        if (!item || !virtualizer) {
          return
        }

        const isStart = index === 0
        const isEnd = index === virtualizer.options.count - 1
        const shouldScroll = reason === 'none' || (reason === 'keyboard' && (isStart || isEnd))

        if (shouldScroll) {
          queueMicrotask(() => {
            virtualizer.scrollToIndex(index, { align: isEnd ? 'start' : 'end' })
          })
        }
      }}
    >
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Search 10,000 items
        <Autocomplete.Input class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white" />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.Empty>
              <div class="py-3 px-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No items found.
              </div>
            </Autocomplete.Empty>
            <Autocomplete.List class="p-0">
              <VirtualizedList
                onVirtualizer={(v) => {
                  virtualizer = v
                }}
              />
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

function VirtualizedList(props: { onVirtualizer: (virtualizer: Virtualizer | null) => void }) {
  const filteredItems = createMemo(() => Autocomplete.useFilteredItems<VirtualizedItem>())

  let scrollElement: HTMLDivElement | null = null

  const virtualizer = createVirtualList({
    count: () => filteredItems().length,
    getScrollElement: () => scrollElement,
    estimateSize: () => 32,
    overscan: 20,
    paddingStart: 4,
    paddingEnd: 4,
    scrollPaddingEnd: 4,
    scrollPaddingStart: 4,
  })

  createEffect(
    () => props.onVirtualizer,
    (onVirtualizer) => {
      onVirtualizer(virtualizer)
      return () => {
        onVirtualizer(null)
      }
    },
  )

  const handleScrollElementRef = (element: HTMLDivElement | null) => {
    scrollElement = element
    if (element) {
      virtualizer.measure()
    }
  }

  return (
    <Show when={filteredItems().length > 0}>
      <div
        role="presentation"
        ref={handleScrollElementRef}
        onScroll={virtualizer.handleScroll}
        class="h-[min(22.5rem,var(--total-size))] max-h-[var(--available-height)] overflow-auto overscroll-contain scroll-py-1"
        style={{ '--total-size': `${virtualizer.getTotalSize()}px` }}
      >
        <div
          role="presentation"
          class="relative w-full"
          style={{ height: `${virtualizer.getTotalSize()}px` }}
        >
          <For each={virtualizer.getVirtualItems()}>
            {(virtualItem) => {
              const item = () => filteredItems()[virtualItem.index]
              return (
                <Show when={item()}>
                  {(resolvedItem) => (
                    <Autocomplete.Item
                      index={virtualItem.index}
                      data-index={virtualItem.index}
                      ref={virtualizer.measureElement}
                      value={resolvedItem()}
                      class="flex cursor-default py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                      aria-setsize={filteredItems().length}
                      aria-posinset={virtualItem.index + 1}
                      style={{
                        position: 'absolute',
                        top: '0px',
                        left: '0px',
                        width: '100%',
                        height: `${virtualItem.size}px`,
                        transform: `translateY(${virtualItem.start}px)`,
                      }}
                    >
                      {resolvedItem().name}
                    </Autocomplete.Item>
                  )}
                </Show>
              )
            }}
          </For>
        </div>
      </div>
    </Show>
  )
}

interface VirtualizedItem {
  id: string
  name: string
}

function getItemLabel(item: VirtualizedItem | null) {
  return item ? item.name : ''
}

const virtualizedItems: Array<VirtualizedItem> = Array.from({ length: 10_000 }, (_, index) => {
  const id = String(index + 1)
  const indexLabel = id.padStart(4, '0')
  return { id, name: `Item ${indexLabel}` }
})
