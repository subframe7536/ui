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
  it('renders tree with default accessors, ARIA attributes, roving tabindex, and open/closed data attributes', () => {
    const onValueChange =
      vi.fn<(value: string | null, details: TreeRootChangeEventDetails) => void>()

    const { container, getByRole } = render(() => (
      <Tree.Root aria-label="Files" items={SAMPLE_TREE} onValueChange={onValueChange} />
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
    expect(srcItem.hasAttribute('data-closed')).toBe(true)
    expect(srcItem.hasAttribute('data-open')).toBe(false)
    expect(srcItem.getAttribute('tabindex')).toBe('0')
    expect(pkgItem.getAttribute('tabindex')).toBe('-1')
    expect(pkgItem.getAttribute('aria-expanded')).toBeNull()
    expect(pkgItem.hasAttribute('data-leaf')).toBe(true)
    expect(pkgItem.hasAttribute('data-closed')).toBe(false)

    // Clicking branch selects (narrowed single string value) and opens it
    fireEvent.click(srcItem)
    expect(onValueChange).toHaveBeenCalledWith('src', expect.anything())
    expect(srcItem.getAttribute('aria-expanded')).toBe('true')
    expect(srcItem.getAttribute('aria-selected')).toBe('true')
    expect(srcItem.hasAttribute('data-open')).toBe(true)
    expect(srcItem.hasAttribute('data-closed')).toBe(false)
    expect(srcItem.hasAttribute('data-selected')).toBe(true)

    const componentsItem = getTreeItem(container, 'components')
    expect(componentsItem.getAttribute('aria-level')).toBe('2')
    expect(componentsItem.style.getPropertyValue('--tree-level')).toBe('1')

    // Clicking again closes it
    fireEvent.click(srcItem)
    expect(srcItem.getAttribute('aria-expanded')).toBe('false')
    expect(srcItem.hasAttribute('data-closed')).toBe(true)
    expect(container.querySelectorAll('[role="treeitem"]').length).toBe(3)
  })

  it('supports keyboard navigation (Arrows, Home, End, *, Enter, Space, Typeahead, loopFocus, and RTL)', () => {
    const onAction = vi.fn<(item: TreeItemInstance<FileNode>) => void>()

    const { container } = render(() => (
      <Tree.Root aria-label="Files" items={SAMPLE_TREE} loopFocus onAction={onAction} />
    ))

    const src = getTreeItem(container, 'src')
    src.focus()

    // loopFocus wraps ArrowUp from first item to last item
    fireEvent.keyDown(src, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(getTreeItem(container, 'README.md'))
    fireEvent.keyDown(getTreeItem(container, 'README.md'), { key: 'ArrowDown' })
    expect(document.activeElement).toBe(src)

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
    expect(onAction.mock.calls[0]?.[0]?.value).toBe('index')

    // ArrowLeft from leaf moves to parent
    fireEvent.keyDown(index, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(src)

    // ArrowLeft on open branch closes it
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
        <Tree.Root aria-label="RTL Files" items={SAMPLE_TREE} />
      </DirectionProvider>
    ))
    const rtlSrc = getTreeItem(rtlContainer, 'src')
    rtlSrc.focus()
    fireEvent.keyDown(rtlSrc, { key: 'ArrowLeft' })
    expect(rtlSrc.getAttribute('aria-expanded')).toBe('true')
  })

  it('supports multiple selection with narrowed array value, Ctrl+Click, and Ctrl+A', () => {
    const onValueChange =
      vi.fn<(value: Array<string>, details: TreeRootChangeEventDetails) => void>()

    const { container, getByRole } = render(() => (
      <Tree.Root
        aria-label="Multi"
        items={SAMPLE_TREE}
        selectionMode="multiple"
        defaultValue={['src']}
        onValueChange={onValueChange}
      />
    ))

    expect(getByRole('tree').getAttribute('aria-multiselectable')).toBe('true')

    const src = getTreeItem(container, 'src')
    const pkg = getTreeItem(container, 'package.json')
    const readme = getTreeItem(container, 'README.md')

    expect(src.getAttribute('aria-selected')).toBe('true')

    fireEvent.click(readme, { ctrlKey: true })
    expect(onValueChange).toHaveBeenLastCalledWith(['src', 'readme'], expect.anything())
    expect(src.getAttribute('aria-selected')).toBe('true')
    expect(readme.getAttribute('aria-selected')).toBe('true')
    expect(pkg.getAttribute('aria-selected')).toBe('false')

    // Ctrl+A selects all enabled loaded items
    src.focus()
    fireEvent.keyDown(src, { key: 'a', ctrlKey: true })
    expect(pkg.getAttribute('aria-selected')).toBe('true')
  })

  it('supports cascading checkboxes with indeterminate parent state', () => {
    const onCheckedValueChange =
      vi.fn<(value: Array<string>, details: TreeRootChangeEventDetails) => void>()

    const { container } = render(() => (
      <Tree.Root
        aria-label="Checkable"
        items={SAMPLE_TREE}
        defaultExpandedValue={['src', 'components']}
        checkable
        onCheckedValueChange={onCheckedValueChange}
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

  it('supports lazy loading via loadChildren and isItemLeaf', async () => {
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
        isItemLeaf={(node) => node.isLeaf === true}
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

  it('supports children render function, ItemContent, explicit Group, ItemAction isolation, actionsRef, and cancelable events', () => {
    const actionClick = vi.fn<() => void>()
    let treeActions: TreeRootActions<FileNode> | undefined
    const [expanded, setExpanded] = createSignal<Array<string>>([])

    const { container, getByText } = render(() => (
      <Tree.Root
        aria-label="Custom"
        items={SAMPLE_TREE}
        expandedValue={expanded()}
        onExpandedValueChange={(value, details) => {
          if (value.includes('components')) {
            details.cancel()
            return
          }
          setExpanded(value)
        }}
        actionsRef={(actions) => {
          treeActions = actions
        }}
      >
        {(item) => (
          <Tree.Item
            item={item}
            class={(state) => (state.selected ? 'item-selected' : 'item-idle')}
          >
            <Tree.ItemContent class="row-content">
              <Tree.ItemTrigger>{item.open ? '-' : '+'}</Tree.ItemTrigger>
              <Tree.ItemLabel />
              <Tree.ItemAction>
                <button type="button" onClick={actionClick}>
                  Action {item.label}
                </button>
              </Tree.ItemAction>
            </Tree.ItemContent>
            <Tree.Group class="custom-group" />
          </Tree.Item>
        )}
      </Tree.Root>
    ))

    const src = getTreeItem(container, 'src')
    // Clicking inside Tree.ItemAction does not select or expand the item
    fireEvent.click(getByText('Action src'))
    expect(actionClick).toHaveBeenCalledTimes(1)
    expect(src.getAttribute('aria-expanded')).toBe('false')
    expect(src.getAttribute('aria-selected')).toBe('false')

    // Imperative expand via actionsRef renders only the explicit Tree.Group (no duplicate group)
    treeActions?.expand('src')
    flush()
    expect(src.getAttribute('aria-expanded')).toBe('true')
    const groups = src.querySelectorAll(':scope > [role="group"]')
    expect(groups.length).toBe(1)
    expect(groups[0]?.classList.contains('custom-group')).toBe(true)

    // Canceled expansion for 'components'
    treeActions?.expand('components')
    flush()
    expect(getTreeItem(container, 'components').getAttribute('aria-expanded')).toBe('false')
  })

  it('skips disabled items and supports root disabled prop', () => {
    const itemsWithDisabled: Array<FileNode> = [
      { id: 'a', name: 'Alpha' },
      { id: 'b', name: 'Beta', disabled: true },
      { id: 'c', name: 'Gamma' },
    ]

    const { container } = render(() => (
      <Tree.Root aria-label="Disabled" items={itemsWithDisabled} />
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

    const { container: rootDisabledContainer, getByRole } = render(() => (
      <Tree.Root aria-label="RootDisabled" items={SAMPLE_TREE} disabled />
    ))
    const disabledTree = getByRole('tree', { name: 'RootDisabled' })
    expect(disabledTree.hasAttribute('data-disabled')).toBe(true)
    expect(disabledTree.getAttribute('aria-disabled')).toBe('true')
    const disabledSrc = getTreeItem(rootDisabledContainer, 'src')
    fireEvent.click(disabledSrc)
    expect(disabledSrc.getAttribute('aria-expanded')).toBe('false')
    expect(disabledSrc.getAttribute('aria-selected')).toBe('false')
  })

  it('supports hiddenUntilFound on closed groups and opens on beforematch', () => {
    const { container } = render(() => (
      <Tree.Root aria-label="Searchable" items={SAMPLE_TREE} hiddenUntilFound />
    ))

    const src = getTreeItem(container, 'src')
    const group = src.querySelector<HTMLElement>(':scope > [role="group"]')!
    expect(group).toBeDefined()
    expect(group.getAttribute('hidden')).toBe('until-found')

    group.dispatchEvent(new Event('beforematch', { bubbles: true }))
    flush()
    expect(src.getAttribute('aria-expanded')).toBe('true')
    expect(group.getAttribute('hidden')).toBeNull()
  })

  it('prevents text selection on rapid/shift mousedown and isolates ItemContent state from expanded children', () => {
    const { container } = render(() => (
      <Tree.Root aria-label="Files" items={SAMPLE_TREE}>
        {(item) => (
          <Tree.Item item={item}>
            <Tree.ItemContent class="tree-row">
              <Tree.ItemTrigger />
              <Tree.ItemLabel />
            </Tree.ItemContent>
            <Tree.Group />
          </Tree.Item>
        )}
      </Tree.Root>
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

    // Clicking opens src while setting data-selected/data-focused only on src's ItemContent
    fireEvent.click(src)
    const srcRow = src.querySelector<HTMLElement>(':scope > .tree-row')!
    expect(srcRow.hasAttribute('data-open')).toBe(true)
    expect(srcRow.hasAttribute('data-selected')).toBe(true)
    expect(srcRow.hasAttribute('data-focused')).toBe(true)

    const componentsRow = getTreeItem(container, 'components').querySelector<HTMLElement>(
      ':scope > .tree-row',
    )!
    const indexRow = getTreeItem(container, 'index.ts').querySelector<HTMLElement>(
      ':scope > .tree-row',
    )!
    expect(componentsRow.hasAttribute('data-selected')).toBe(false)
    expect(componentsRow.hasAttribute('data-focused')).toBe(false)
    expect(indexRow.hasAttribute('data-selected')).toBe(false)
    expect(indexRow.hasAttribute('data-focused')).toBe(false)
  })

  it('renders Tree.IndentGuide segments matching ancestor depth', () => {
    const { container } = render(() => (
      <Tree.Root
        aria-label="Files"
        items={SAMPLE_TREE}
        defaultExpandedValue={['src', 'components']}
      >
        {(item) => (
          <Tree.Item item={item}>
            <Tree.ItemContent class="tree-row">
              <Tree.IndentGuide class="indent-guide" />
              <Tree.ItemTrigger />
              <Tree.ItemLabel />
            </Tree.ItemContent>
            <Tree.Group />
          </Tree.Item>
        )}
      </Tree.Root>
    ))

    const srcRow = getTreeItem(container, 'src').querySelector<HTMLElement>(':scope > .tree-row')!
    const componentsRow = getTreeItem(container, 'components').querySelector<HTMLElement>(
      ':scope > .tree-row',
    )!
    const buttonRow = getTreeItem(container, 'Button.tsx').querySelector<HTMLElement>(
      ':scope > .tree-row',
    )!

    expect(srcRow.querySelectorAll('[data-tree-indent-guide]').length).toBe(0)

    const componentsGuides = componentsRow.querySelectorAll('[data-tree-indent-guide]')
    expect(componentsGuides.length).toBe(1)
    expect(componentsGuides[0]?.getAttribute('data-depth')).toBe('0')
    expect(componentsGuides[0]?.getAttribute('data-level')).toBe('2')
    expect(componentsGuides[0]?.getAttribute('aria-hidden')).toBe('true')

    const buttonGuides = buttonRow.querySelectorAll('[data-tree-indent-guide]')
    expect(buttonGuides.length).toBe(2)
    expect(buttonGuides[0]?.getAttribute('data-depth')).toBe('0')
    expect(buttonGuides[1]?.getAttribute('data-depth')).toBe('1')
    expect(buttonGuides[1]?.getAttribute('data-level')).toBe('3')
  })
})
