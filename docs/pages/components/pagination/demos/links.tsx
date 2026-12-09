import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const LINK_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationLinksDemo() {
  return (
    <Pagination.Root total={80} defaultPage={2} fixedItems getHref={(page) => `#page-${page}`}>
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={LINK_CLASS} onClick={(event) => event.preventDefault()}>
            Prev
          </Pagination.Previous>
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
                <Pagination.Item
                  page={item.page}
                  class={LINK_CLASS}
                  onClick={(event) => event.preventDefault()}
                >
                  {item.page}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={LINK_CLASS} onClick={(event) => event.preventDefault()}>
            Next
          </Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}
