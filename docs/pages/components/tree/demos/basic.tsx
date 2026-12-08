import { Tree } from '@subf/ui/tree'

interface FileNode {
  id: string
  name: string
  children?: Array<FileNode>
}

const FILES: Array<FileNode> = [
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

export function TreeBasicDemo() {
  return (
    <Tree.Root
      aria-label="Project files"
      items={FILES}
      getKey={(node) => node.id}
      getChildren={(node) => node.children}
      getItemLabel={(node) => node.name}
      defaultExpandedKeys={['src', 'components']}
      class="w-full max-w-xs list-none p-0 text-sm text-neutral-900 dark:text-neutral-100"
      renderItem={(item) => (
        <Tree.Item item={item} class="list-none outline-none [&>ul]:list-none [&>ul]:pl-4">
          <div class="flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 hover:bg-neutral-100 in-data-[selected]:bg-neutral-200 in-data-[focused]:outline-2 in-data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:in-data-[selected]:bg-neutral-700 dark:in-data-[focused]:outline-white">
            <Tree.ItemTrigger class="inline-flex size-4 items-center justify-center text-xs text-neutral-500 data-[leaf]:invisible">
              {item.expanded ? '▾' : '▸'}
            </Tree.ItemTrigger>
            <Tree.ItemLabel />
          </div>
        </Tree.Item>
      )}
    />
  )
}
