import { createEffect, createSignal } from 'solid-js'
import type { Accessor, Setter } from 'solid-js'

export interface HighlightProjection<Key = string> {
  /**
   * Reactive accessor returning the currently highlighted key (`undefined` when cleared).
   */
  activeKey: Accessor<Key | undefined>
  /**
   * Reads the currently highlighted key without tracking dependencies.
   */
  getActiveKey: () => Key | undefined
  /**
   * Updates the highlighted key in O(1), notifying only the previously active and newly active keys.
   */
  setActive: (nextKey: Key | null | undefined) => void
  /**
   * Returns a reactive O(1) boolean accessor that becomes `true` only when `getKey()` equals the
   * active key, cleaning up stale registry entries automatically on key change or unmount.
   */
  useHighlighted: (getKey: Accessor<Key | null | undefined>) => Accessor<boolean>
  /**
   * Number of keys currently tracked in the internal registry (for leak-free cleanup verification).
   */
  entryCount: () => number
}

interface HighlightCell {
  count: number
  read: Accessor<boolean>
  write: Setter<boolean>
}

/**
 * Lightweight O(1) highlight projection built purely on fine-grained Solid 2 signals (`Map<Key, HighlightCell>`)
 * without pulling in `@solidjs/signals/store`.
 */
export function createHighlightProjection<Key = string>(
  initialKey?: Key | null | undefined,
): HighlightProjection<Key> {
  const normalizedInitial = initialKey ?? undefined
  let currentKey: Key | undefined = normalizedInitial
  const [activeKey, setActiveKey] = createSignal<Key | undefined>(normalizedInitial as never)
  const cells = new Map<Key, HighlightCell>()

  function getCell(key: Key): HighlightCell {
    let cell = cells.get(key)
    if (!cell) {
      const [read, write] = createSignal(Object.is(currentKey, key))
      cell = { count: 0, read, write }
      cells.set(key, cell)
    }
    return cell
  }

  function setActive(next: Key | null | undefined): void {
    const nextKey = next ?? undefined
    if (Object.is(currentKey, nextKey)) {
      return
    }

    const prevKey = currentKey
    currentKey = nextKey

    if (prevKey !== undefined) {
      const prevCell = cells.get(prevKey)
      if (prevCell) {
        prevCell.write(false)
      }
    }

    if (nextKey !== undefined) {
      const nextCell = cells.get(nextKey)
      if (nextCell) {
        nextCell.write(true)
      }
    }

    setActiveKey(() => nextKey)
  }

  function useHighlighted(getKey: Accessor<Key | null | undefined>): Accessor<boolean> {
    const [cell, setCell] = createSignal<HighlightCell | undefined>(undefined)

    createEffect(
      () => getKey() ?? undefined,
      (key) => {
        if (key === undefined) {
          setCell(undefined)
          return
        }
        const entry = getCell(key)
        entry.count += 1
        setCell(entry)
        return () => {
          entry.count -= 1
          if (entry.count <= 0) {
            cells.delete(key)
          }
          setCell(undefined)
        }
      },
    )

    return () => {
      const currentCell = cell()
      if (currentCell) {
        return currentCell.read()
      }
      const key = getKey() ?? undefined
      return key !== undefined && Object.is(activeKey(), key)
    }
  }

  return {
    activeKey,
    getActiveKey: () => currentKey,
    setActive,
    useHighlighted,
    entryCount: () => cells.size,
  }
}
