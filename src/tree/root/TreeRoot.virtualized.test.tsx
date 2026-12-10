import { fireEvent, render } from '@solidjs/testing-library'
import { createMemo, createSignal, For, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Tree } from '../index'
import type { TreeItemInstance, TreeRootActions, TreeRootFocusEventDetails } from '../index'

interface VirtualNode {
  id: string
  name: string
  children?: Array<VirtualNode>
}

const VIRTUAL_TREE: Array<VirtualNode> = Array.from({ length: 50 }, (_, g) => ({
  id: `group-${g}`,
  name: `Group ${g + 1}`,
  children: Array.from({ length: 10 }, (_, c) => ({
    id: `group-${g}-item-${c}`,
    name: `Item ${g + 1}.${c + 1}`,
  })),
}))

describe('<Tree.Root virtualized />', () => {
  it('renders custom virtualized JSX children via Tree.useFlattenedItems and skips nested Tree.Group', () => {
    const [windowStart, setWindowStart] = createSignal(0)
    const onItemFocused =
      vi.fn<
        (
          item: TreeItemInstance<VirtualNode> | undefined,
          details: TreeRootFocusEventDetails,
        ) => void
      >()
    let actions: TreeRootActions<VirtualNode> | undefined

    function VirtualTreeBody() {
      const flattened = createMemo(() => Tree.useFlattenedItems<VirtualNode>())
      const slice = createMemo(() => flattened().slice(windowStart(), windowStart() + 6))

      return (
        <div data-testid="virtual-body">
          <For each={slice()}>
            {(item) => (
              <Tree.Item item={item}>
                <Tree.ItemRow>
                  <Tree.IndentGuide />
                  <Tree.ItemTrigger>
                    <Tree.ItemIndicator />
                  </Tree.ItemTrigger>
                  <Tree.ItemLabel />
                </Tree.ItemRow>
                <Tree.Group>{() => <div data-testid="nested-should-not-render" />}</Tree.Group>
              </Tree.Item>
            )}
          </For>
        </div>
      )
    }

    const { container } = render(() => (
      <Tree.Root
        virtualized
        aria-label="Virtual tree"
        items={VIRTUAL_TREE}
        defaultExpandedValue={['group-0']}
        onItemFocused={onItemFocused}
        actionsRef={(a) => {
          actions = a
        }}
      >
        <VirtualTreeBody />
      </Tree.Root>
    ))
    flush()

    // 50 groups + 10 expanded children = 60 flattened items, but only 6 are mounted
    expect(actions?.getFlattenedItems()).toHaveLength(60)
    expect(container.querySelectorAll('[role="treeitem"]')).toHaveLength(6)
    expect(container.querySelector('[role="group"]')).toBeNull()
    expect(container.querySelector('[data-testid="nested-should-not-render"]')).toBeNull()

    // Press End on first item -> onItemFocused fires with logical flattened index 59
    const firstItem = container.querySelector<HTMLElement>('[role="treeitem"]')!
    firstItem.focus()
    fireEvent.keyDown(firstItem, { key: 'End' })
    flush()

    expect(onItemFocused).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: 'group-49' }),
      expect.objectContaining({ index: 59, reason: 'keyboard' }),
    )

    // Once external virtualizer scrolls window to include index 59, pendingFocus moves DOM focus
    setWindowStart(54)
    flush()

    const lastItem = Array.from(container.querySelectorAll<HTMLElement>('[role="treeitem"]')).find(
      (el) => el.getAttribute('aria-label') === 'Group 50',
    )
    expect(lastItem).toBeDefined()
    expect(document.activeElement).toBe(lastItem)
  })
})
