import { Tree } from '@subf/ui/tree'

interface PermissionNode {
  id: string
  name: string
  children?: Array<PermissionNode>
}

const PERMISSIONS: Array<PermissionNode> = [
  {
    id: 'repo',
    name: 'Repository',
    children: [
      { id: 'repo:read', name: 'Read' },
      { id: 'repo:write', name: 'Write' },
      { id: 'repo:admin', name: 'Admin' },
    ],
  },
  {
    id: 'issues',
    name: 'Issues',
    children: [
      { id: 'issues:read', name: 'Read' },
      { id: 'issues:write', name: 'Write' },
    ],
  },
]

export function TreeCheckboxesDemo() {
  return (
    <Tree.Root
      aria-label="Permissions"
      items={PERMISSIONS}
      getKey={(node) => node.id}
      getChildren={(node) => node.children}
      getItemLabel={(node) => node.name}
      defaultExpandedKeys={['repo', 'issues']}
      defaultCheckedKeys={['repo:read', 'issues']}
      checkable
      class="w-full max-w-xs list-none p-0 text-sm text-neutral-900 dark:text-neutral-100"
      renderItem={(item) => (
        <Tree.Item item={item} class="list-none outline-none [&>ul]:list-none [&>ul]:pl-4">
          <div class="flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <Tree.ItemTrigger class="inline-flex size-4 items-center justify-center text-xs text-neutral-500 data-[leaf]:invisible">
              {item.expanded ? '▾' : '▸'}
            </Tree.ItemTrigger>
            <Tree.ItemCheckbox class="inline-flex size-4 items-center justify-center border border-neutral-400 bg-white text-xs text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white">
              {item.checkedState === 'checked'
                ? '✓'
                : item.checkedState === 'indeterminate'
                  ? '−'
                  : ''}
            </Tree.ItemCheckbox>
            <Tree.ItemLabel />
          </div>
        </Tree.Item>
      )}
    />
  )
}
