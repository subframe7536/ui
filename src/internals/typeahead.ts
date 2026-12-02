import type { Accessor } from 'solid-js'
import { onCleanup, untrack } from 'solid-js'

export interface CreateTypeaheadOptions<TItem> {
  items: Accessor<Array<TItem>>
  getText: (item: TItem) => string
  isDisabled?: (item: TItem) => boolean
  getActiveIndex?: () => number
  onMatch: (item: TItem, index: number) => void
  timeoutMs?: number
}

const DEFAULT_COLLATOR = new Intl.Collator(undefined, {
  usage: 'search',
  sensitivity: 'base',
})

function startsWithCollator(text: string, query: string): boolean {
  if (!query) {
    return true
  }
  const normalized = text.trim()
  if (normalized.length < query.length) {
    return false
  }
  return DEFAULT_COLLATOR.compare(normalized.slice(0, query.length), query) === 0
}

export function isTypeaheadKey(event: KeyboardEvent): boolean {
  return (
    event.key.length === 1 &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  )
}

export function createTypeahead<TItem>(options: CreateTypeaheadOptions<TItem>) {
  const timeoutMs = options.timeoutMs ?? 500
  let buffer = ''
  let timer: ReturnType<typeof setTimeout> | undefined

  function reset() {
    buffer = ''
    if (timer !== undefined) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  onCleanup(reset)

  function handleKeyDown(event: KeyboardEvent): boolean {
    if (!isTypeaheadKey(event)) {
      return false
    }
    if (event.key === ' ' && buffer.length === 0) {
      return false
    }

    if (timer !== undefined) {
      clearTimeout(timer)
    }
    buffer += event.key
    timer = setTimeout(reset, timeoutMs)

    const items = untrack(options.items)
    if (items.length === 0) {
      return false
    }

    const activeIndex = options.getActiveIndex?.() ?? -1
    const isRepeatedChar = buffer.length > 1 && buffer.split('').every((ch) => ch === buffer[0])
    const searchQuery = isRepeatedChar ? buffer[0]! : buffer
    const startIndex = isRepeatedChar
      ? (activeIndex + 1) % items.length
      : Math.max(0, activeIndex)

    for (let offset = 0; offset < items.length; offset += 1) {
      const index = (startIndex + offset) % items.length
      const item = items[index]!
      if (options.isDisabled?.(item)) {
        continue
      }
      if (startsWithCollator(options.getText(item), searchQuery)) {
        options.onMatch(item, index)
        return true
      }
    }

    return false
  }

  return {
    handleKeyDown,
    reset,
    get isTyping() {
      return buffer.length > 0
    },
  }
}
