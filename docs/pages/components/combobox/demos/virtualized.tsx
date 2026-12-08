import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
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
  enabled: () => boolean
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
    if (!config.enabled() || count === 0) {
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

export function VirtualizedComboboxDemo(): JSX.Element {
  const [open, setOpen] = createSignal(false)
  let virtualizer: Virtualizer | null = null

  return (
    <Combobox.Root
      virtualized
      items={virtualizedItems}
      open={open()}
      onOpenChange={setOpen}
      itemToStringLabel={getItemLabel}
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
      <label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        Search 10,000 items
        <Combobox.Input class="h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white" />
      </label>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-3 px-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No items found.
              </div>
            </Combobox.Empty>
            <Combobox.List class="p-0">
              <VirtualizedList
                open={open()}
                onVirtualizer={(v) => {
                  virtualizer = v
                }}
              />
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}

function VirtualizedList(props: {
  open: boolean
  onVirtualizer: (virtualizer: Virtualizer | null) => void
}) {
  const filteredItems = createMemo(() => Combobox.useFilteredItems<VirtualizedItem>())

  let scrollElement: HTMLDivElement | null = null

  const virtualizer = createVirtualList({
    enabled: () => props.open,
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
                    <Combobox.Item
                      index={virtualItem.index}
                      data-index={virtualItem.index}
                      ref={virtualizer.measureElement}
                      value={resolvedItem()}
                      class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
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
                      <Combobox.ItemIndicator class="col-start-1">
                        <CheckIcon />
                      </Combobox.ItemIndicator>
                      <span class="col-start-2">{resolvedItem().name}</span>
                    </Combobox.Item>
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

function CheckIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      class="block"
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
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
