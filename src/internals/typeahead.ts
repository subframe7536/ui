import type { Accessor } from 'solid-js'
import { untrack } from 'solid-js'

import { createTimeout } from './timeout-manager'

export interface CreateTypeaheadOptions<TItem> {
  items: Accessor<Array<TItem>>
  getText: (item: TItem) => string
  isDisabled?: (item: TItem) => boolean
  getActiveIndex?: () => number
  onMatch: (item: TItem, index: number) => void
  timeoutMs?: number
}

type TypeaheadState =
  | { readonly status: 'idle' }
  | { readonly status: 'typing'; readonly buffer: string }

const IDLE_STATE: TypeaheadState = { status: 'idle' }

let defaultCollator: Intl.Collator | undefined

function getDefaultCollator(): Intl.Collator {
  defaultCollator ??= new Intl.Collator(undefined, {
    usage: 'search',
    sensitivity: 'base',
  })
  return defaultCollator
}

function startsWithCollator(text: string, query: string): boolean {
  if (!query) {
    return true
  }
  const normalized = text.trim()
  if (normalized.length < query.length) {
    return false
  }
  return getDefaultCollator().compare(normalized.slice(0, query.length), query) === 0
}

export function isTypeaheadKey(event: KeyboardEvent): boolean {
  return event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
}

export function createTypeahead<TItem>(options: CreateTypeaheadOptions<TItem>) {
  const timeoutMs = options.timeoutMs ?? 500
  let state: TypeaheadState = IDLE_STATE
  const timer = createTimeout()

  function reset() {
    state = IDLE_STATE
    timer.clear()
  }

  function handleKeyDown(event: KeyboardEvent): boolean {
    if (!isTypeaheadKey(event)) {
      return false
    }
    if (event.key === ' ' && state.status === 'idle') {
      return false
    }

    const nextBuffer = (state.status === 'typing' ? state.buffer : '') + event.key
    state = { status: 'typing', buffer: nextBuffer }
    timer.start(timeoutMs, reset)

    const items = untrack(options.items)
    if (items.length === 0) {
      return false
    }

    const activeIndex = options.getActiveIndex?.() ?? -1
    let isRepeatedChar = nextBuffer.length > 1
    if (isRepeatedChar) {
      const firstChar = nextBuffer[0]!.toLowerCase()
      for (let i = 1; i < nextBuffer.length; i += 1) {
        if (nextBuffer[i]!.toLowerCase() !== firstChar) {
          isRepeatedChar = false
          break
        }
      }
    }
    const allowRapidCycle =
      isRepeatedChar &&
      items.every((item) => {
        if (options.isDisabled?.(item)) {
          return true
        }
        const text = options.getText(item).trim()
        return text.length < 2 || text[0]!.toLowerCase() !== text[1]!.toLowerCase()
      })
    const searchQuery = allowRapidCycle ? nextBuffer[0]! : nextBuffer
    const startIndex = allowRapidCycle ? (activeIndex + 1) % items.length : Math.max(0, activeIndex)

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
      return state.status === 'typing'
    },
  }
}
