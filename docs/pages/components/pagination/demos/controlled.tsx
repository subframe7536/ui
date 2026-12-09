import { Pagination } from '@subf/ui/pagination'
import { createSignal, Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationControlledDemo() {
  const [page, setPage] = createSignal(3)

  return (
    <div class="flex flex-col items-center gap-3">
      <p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Current page: <strong class="text-neutral-900 dark:text-neutral-100">{page()}</strong> of 12
      </p>
      <Pagination.Root count={12} value={page()} onValueChange={setPage}>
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
                  <Pagination.Item value={item.value} class={BUTTON_CLASS}>
                    {item.value}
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
    </div>
  )
}
