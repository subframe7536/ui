import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationFixedItemsDemo() {
  return (
    <Pagination.Root
      total={150}
      defaultPage={1}
      siblingCount={1}
      boundaryCount={1}
      fixedItems="no-ellipsis"
    >
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={BUTTON_CLASS}>Prev</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page'}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                    …
                  </Pagination.Ellipsis>
                }
              >
                <Pagination.Item page={item.page} class={BUTTON_CLASS}>
                  {item.page}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={BUTTON_CLASS}>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}
