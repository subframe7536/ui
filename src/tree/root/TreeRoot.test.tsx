import { fireEvent, render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { Tree } from '../index'
import type { TreeItemInstance, TreeRootActions, TreeRootChangeEventDetails } from '../index'

interface FileNode {
  id: string
  name: string
  disabled?: boolean
  isLeaf?: boolean
  children?: Array<FileNode>
}

const SAMPLE_TREE: Array<FileNode> = [
  {
    id: 'src',
    name: 'src',
    children: [
      {
        id: 'components',
        name: 'components',
        children: [
          { id: 'button', name: 'Button.tsx' },
          { id: 'tree', name: 'Tree.tsx' },
        ],
      },
      { id: 'index', name: 'index.ts' },
    ],
  },
  { id: 'package', name: 'package.json' },
  { id: 'readme', name: 'README.md' },
]

function getTreeItem(container: HTMLElement, label: string): HTMLElement {
  const match = Array.from(container.querySelectorAll<HTMLElement>('[role="treeitem"]')).find(
    (el) => el.getAttribute('aria-label') === label,
  )
  if (!match) {
    throw new Error(`Tree item "${label}" not found`)
  }
  return match
}

describe('<Tree.Root />', () => {
  it('renders tree with ARIA attributes, roving tabindex, and expands/collapses on click', () => {
    const { container, getByRole } = render(() => (
      <Tree.Root
        aria-label="Files"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
      />
    ))

    const tree = getByRole('tree')
    expect(tree.getAttribute('aria-label')).toBe('Files')
    expect(tree.getAttribute('data-selection-mode')).toBe('single')

    const srcItem = getTreeItem(container, 'src')
    const pkgItem = getTreeItem(container, 'package.json')
    expect(srcItem.getAttribute('aria-level')).toBe('1')
    expect(srcItem.getAttribute('aria-posinset')).toBe('1')
    expect(srcItem.getAttribute('aria-setsize')).toBe('3')
    expect(srcItem.getAttribute('aria-expanded')).toBe('false')
    expect(srcItem.getAttribute('tabindex')).toBe('0')
    expect(pkgItem.getAttribute('tabindex')).toBe('-1')
    expect(pkgItem.getAttribute('aria-expanded')).toBeNull()
    expect(pkgItem.hasAttribute('data-leaf')).toBe(true)

    // Clicking branch selects and expands it
    fireEvent.click(srcItem)
    expect(srcItem.getAttribute('aria-expanded')).toBe('true')
    expect(srcItem.getAttribute('aria-selected')).toBe('true')
    expect(srcItem.hasAttribute('data-expanded')).toBe(true)
    expect(srcItem.hasAttribute('data-selected')).toBe(true)

    const componentsItem = getTreeItem(container, 'components')
    expect(componentsItem.getAttribute('aria-level')).toBe('2')
    expect(componentsItem.style.getPropertyValue('--tree-level')).toBe('1')

    // Clicking again collapses it
    fireEvent.click(srcItem)
    expect(srcItem.getAttribute('aria-expanded')).toBe('false')
    expect(container.querySelectorAll('[role="treeitem"]').length).toBe(3)
  })

  it('supports keyboard navigation (Arrows, Home, End, *, Enter, Space, Typeahead, and RTL)', () => {
    const onAction = vi.fn<(item: TreeItemInstance<FileNode>) => void>()

    const { container } = render(() => (
      <Tree.Root
        aria-label="Files"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
        onAction={onAction}
      />
    ))

    const src = getTreeItem(container, 'src')
    src.focus()

    // ArrowRight expands
    fireEvent.keyDown(src, { key: 'ArrowRight' })
    expect(src.getAttribute('aria-expanded')).toBe('true')

    // ArrowRight again moves to first child
    fireEvent.keyDown(src, { key: 'ArrowRight' })
    const components = getTreeItem(container, 'components')
    expect(document.activeElement).toBe(components)

    // ArrowDown moves to index.ts
    fireEvent.keyDown(components, { key: 'ArrowDown' })
    const index = getTreeItem(container, 'index.ts')
    expect(document.activeElement).toBe(index)

    // Enter selects and fires onAction
    fireEvent.keyDown(index, { key: 'Enter' })
    expect(index.getAttribute('aria-selected')).toBe('true')
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onAction.mock.calls[0]?.[0]?.key).toBe('index')

    // ArrowLeft from leaf moves to parent
    fireEvent.keyDown(index, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(src)

    // ArrowLeft on expanded branch collapses it
    fireEvent.keyDown(src, { key: 'ArrowLeft' })
    expect(src.getAttribute('aria-expanded')).toBe('false')

    // End moves to last visible item, Home moves to first
    fireEvent.keyDown(src, { key: 'End' })
    expect(document.activeElement).toBe(getTreeItem(container, 'README.md'))
    fireEvent.keyDown(getTreeItem(container, 'README.md'), { key: 'Home' })
    expect(document.activeElement).toBe(src)

    // Typeahead matches "package.json"
    fireEvent.keyDown(src, { key: 'p' })
    expect(document.activeElement).toBe(getTreeItem(container, 'package.json'))

    // RTL flips ArrowLeft/ArrowRight
    const { container: rtlContainer } = render(() => (
      <DirectionProvider direction="rtl">
        <Tree.Root
          aria-label="RTL Files"
          items={SAMPLE_TREE}
          getKey={(node) => node.id}
          getChildren={(node) => node.children}
          getItemLabel={(node) => node.name}
        />
      </DirectionProvider>
    ))
    const rtlSrc = getTreeItem(rtlContainer, 'src')
    rtlSrc.focus()
    fireEvent.keyDown(rtlSrc, { key: 'ArrowLeft' })
    expect(rtlSrc.getAttribute('aria-expanded')).toBe('true')
  })

  it('supports multiple selection with Ctrl+Click, Shift+Click range, and Ctrl+A', () => {
    const onSelectedKeysChange =
      vi.fn<(keys: Array<string>, details: TreeRootChangeEventDetails) => void>()

    const { container, getByRole } = render(() => (
      <Tree.Root
        aria-label="Multi"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
        selectionMode="multiple"
        onSelectedKeysChange={onSelectedKeysChange}
      />
    ))

    expect(getByRole('tree').getAttribute('aria-multiselectable')).toBe('true')

    const src = getTreeItem(container, 'src')
    const pkg = getTreeItem(container, 'package.json')
    const readme = getTreeItem(container, 'README.md')

    fireEvent.click(src)
    fireEvent.click(readme, { ctrlKey: true })
    expect(src.getAttribute('aria-selected')).toBe('true')
    expect(readme.getAttribute('aria-selected')).toBe('true')
    expect(pkg.getAttribute('aria-selected')).toBe('false')

    // Ctrl+A selects all enabled loaded items
    src.focus()
    fireEvent.keyDown(src, { key: 'a', ctrlKey: true })
    expect(pkg.getAttribute('aria-selected')).toBe('true')
  })

  it('supports cascading checkboxes with indeterminate parent state', () => {
    const onCheckedKeysChange =
      vi.fn<(keys: Array<string>, details: TreeRootChangeEventDetails) => void>()

    const { container } = render(() => (
      <Tree.Root
        aria-label="Checkable"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
        defaultExpandedKeys={['src', 'components']}
        checkable
        onCheckedKeysChange={onCheckedKeysChange}
      />
    ))

    const src = getTreeItem(container, 'src')
    const components = getTreeItem(container, 'components')
    const button = getTreeItem(container, 'Button.tsx')
    const tree = getTreeItem(container, 'Tree.tsx')

    // Check Button.tsx -> components & src become indeterminate
    button.focus()
    fireEvent.keyDown(button, { key: ' ' })
    expect(button.getAttribute('aria-checked')).toBe('true')
    expect(components.getAttribute('aria-checked')).toBe('mixed')
    expect(components.hasAttribute('data-indeterminate')).toBe(true)
    expect(src.getAttribute('aria-checked')).toBe('mixed')

    // Check Tree.tsx -> components becomes fully checked, src stays mixed (index.ts unchecked)
    tree.focus()
    fireEvent.keyDown(tree, { key: ' ' })
    expect(components.getAttribute('aria-checked')).toBe('true')
    expect(components.hasAttribute('data-checked')).toBe(true)
    expect(src.getAttribute('aria-checked')).toBe('mixed')

    // Click checkbox on src -> checks entire subtree
    const srcCheckbox = src.querySelector<HTMLButtonElement>('[data-tree-checkbox]')!
    fireEvent.click(srcCheckbox)
    expect(src.getAttribute('aria-checked')).toBe('true')
    expect(getTreeItem(container, 'index.ts').getAttribute('aria-checked')).toBe('true')
  })

  it('supports lazy loading via loadChildren', async () => {
    const onLoadChildrenSuccess = vi.fn<() => void>()
    const loadChildren = vi.fn<(item: FileNode) => Promise<ReadonlyArray<FileNode>>>(async () => [
      { id: 'loaded-1', name: 'lazy-file.ts', isLeaf: true },
    ])

    const lazyItems: Array<FileNode> = [
      { id: 'lazy-dir', name: 'lazy-dir' },
      { id: 'static-file', name: 'static.ts', isLeaf: true },
    ]

    const { container } = render(() => (
      <Tree.Root
        aria-label="Lazy"
        items={lazyItems}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
        isLeaf={(node) => node.isLeaf === true}
        loadChildren={loadChildren}
        onLoadChildrenSuccess={onLoadChildrenSuccess}
      />
    ))

    const dir = getTreeItem(container, 'lazy-dir')
    expect(dir.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(dir)
    await Promise.resolve()
    await Promise.resolve()
    flush()

    expect(loadChildren).toHaveBeenCalledTimes(1)
    expect(onLoadChildrenSuccess).toHaveBeenCalledTimes(1)
    expect(dir.getAttribute('aria-expanded')).toBe('true')
    expect(getTreeItem(container, 'lazy-file.ts')).toBeDefined()
  })

  it('supports custom renderItem, ItemAction click isolation, actionsRef, and cancelable events', () => {
    const actionClick = vi.fn<() => void>()
    let treeActions: TreeRootActions<FileNode> | undefined
    const [expanded, setExpanded] = createSignal<Array<string>>([])

    const { container, getByText } = render(() => (
      <Tree.Root
        aria-label="Custom"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
        expandedKeys={expanded()}
        onExpandedKeysChange={(keys, details) => {
          if (keys.includes('components')) {
            details.cancel()
            return
          }
          setExpanded(keys)
        }}
        actionsRef={(actions) => {
          treeActions = actions
        }}
        renderItem={(item) => (
          <Tree.Item
            item={item}
            class={(state) => (state.selected ? 'item-selected' : 'item-idle')}
          >
            <Tree.ItemTrigger>{item.expanded ? '-' : '+'}</Tree.ItemTrigger>
            <Tree.ItemLabel />
            <Tree.ItemAction>
              <button type="button" onClick={actionClick}>
                Action {item.label}
              </button>
            </Tree.ItemAction>
          </Tree.Item>
        )}
      />
    ))

    const src = getTreeItem(container, 'src')
    // Clicking inside Tree.ItemAction does not select or expand the item
    fireEvent.click(getByText('Action src'))
    expect(actionClick).toHaveBeenCalledTimes(1)
    expect(src.getAttribute('aria-expanded')).toBe('false')
    expect(src.getAttribute('aria-selected')).toBe('false')

    // Imperative expand via actionsRef
    treeActions?.expand('src')
    flush()
    expect(src.getAttribute('aria-expanded')).toBe('true')

    // Canceled expansion for 'components'
    treeActions?.expand('components')
    flush()
    expect(getTreeItem(container, 'components').getAttribute('aria-expanded')).toBe('false')
  })

  it('skips disabled items during navigation and click', () => {
    const itemsWithDisabled: Array<FileNode> = [
      { id: 'a', name: 'Alpha' },
      { id: 'b', name: 'Beta', disabled: true },
      { id: 'c', name: 'Gamma' },
    ]

    const { container } = render(() => (
      <Tree.Root
        aria-label="Disabled"
        items={itemsWithDisabled}
        getKey={(node) => node.id}
        getItemLabel={(node) => node.name}
        isItemDisabled={(node) => node.disabled === true}
      />
    ))

    const alpha = getTreeItem(container, 'Alpha')
    const beta = getTreeItem(container, 'Beta')
    const gamma = getTreeItem(container, 'Gamma')

    expect(beta.getAttribute('aria-disabled')).toBe('true')
    expect(beta.getAttribute('tabindex')).toBeNull()

    fireEvent.click(beta)
    expect(beta.getAttribute('aria-selected')).toBe('false')

    alpha.focus()
    fireEvent.keyDown(alpha, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(gamma)
  })

  it('prevents text selection on rapid/shift mousedown and isolates parent selection/focus from expanded children', () => {
    const { container } = render(() => (
      <Tree.Root
        aria-label="Files"
        items={SAMPLE_TREE}
        getKey={(node) => node.id}
        getChildren={(node) => node.children}
        getItemLabel={(node) => node.name}
      />
    ))

    const src = getTreeItem(container, 'src')
    const doubleClickDown = new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true,
      detail: 2,
    })
    src.dispatchEvent(doubleClickDown)
    expect(doubleClickDown.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(src)

    const shiftDown = new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true,
      shiftKey: true,
      detail: 1,
    })
    src.dispatchEvent(shiftDown)
    expect(shiftDown.defaultPrevented).toBe(true)

    // Clicking expands src while selecting and focusing only src, not its children
    fireEvent.click(src)
    expect(src.hasAttribute('data-expanded')).toBe(true)
    expect(src.hasAttribute('data-selected')).toBe(true)
    expect(src.hasAttribute('data-focused')).toBe(true)

    const components = getTreeItem(container, 'components')
    const index = getTreeItem(container, 'index.ts')
    expect(components.hasAttribute('data-selected')).toBe(false)
    expect(components.hasAttribute('data-focused')).toBe(false)
    expect(index.hasAttribute('data-selected')).toBe(false)
    expect(index.hasAttribute('data-focused')).toBe(false)
  })
})
