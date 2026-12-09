import type { PaginationFixedItems } from '@subf/ui/pagination'
import { Pagination } from '@subf/ui/pagination'
import { Tabs } from '@subf/ui/tabs'
import { createSignal, For, Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

const TAB_CLASS =
  'relative z-1 inline-flex h-7 items-center justify-center whitespace-nowrap rounded-none border-none bg-transparent px-2.5 font-mono text-xs leading-none font-normal text-neutral-950 outline-none select-none hover:not-data-[active]:bg-neutral-100 focus-visible:z-2 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:text-white sm:h-8 sm:px-3 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:text-neutral-950'

const MODES: ReadonlyArray<{
  value: string
  label: string
  fixedItems: PaginationFixedItems
}> = [
  { value: 'false', label: 'false', fixedItems: false },
  { value: 'true', label: 'true', fixedItems: true },
  { value: 'no-ellipsis', label: '"no-ellipsis"', fixedItems: 'no-ellipsis' },
]

export function PaginationFixedItemsDemo() {
  const [mode, setMode] = createSignal<string>('false')
  const [page, setPage] = createSignal(1)

  const fixedItems = (): PaginationFixedItems =>
    MODES.find((item) => item.value === mode())?.fixedItems ?? false

  return (
    <div class="flex flex-col items-center gap-4">
      <Tabs.Root
        value={mode()}
        onValueChange={(value) => {
          if (typeof value === 'string') {
            setMode(value)
          }
        }}
      >
        <Tabs.List
          aria-label="fixedItems mode"
          class="relative z-0 flex border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"
        >
          <For each={MODES}>
            {(item) => (
              <Tabs.Tab value={item.value} class={TAB_CLASS}>
                {item.label}
              </Tabs.Tab>
            )}
          </For>
          <Tabs.Indicator class="pointer-events-none absolute top-px left-0 z-0 h-[calc(100%-2px)] w-(--active-tab-width) translate-x-(--active-tab-left) bg-neutral-950 transition-[translate,width] duration-150 ease-out dark:bg-white" />
        </Tabs.List>
      </Tabs.Root>

      <Pagination.Root
        total={150}
        page={page()}
        onPageChange={setPage}
        siblingCount={1}
        boundaryCount={1}
        fixedItems={fixedItems()}
      >
        <Pagination.List class="flex flex-wrap items-center justify-center gap-1 list-none p-0 m-0">
          <li>
            <Pagination.Previous class={BUTTON_CLASS}>
              <ChevronLeftIcon />
              <span class="sr-only sm:not-sr-only">Prev</span>
            </Pagination.Previous>
          </li>
          <Pagination.Items>
            {(item) => (
              <li>
                <Show
                  when={item.type === 'page'}
                  fallback={
                    <Pagination.Ellipsis class="inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400">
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
            <Pagination.Next class={BUTTON_CLASS}>
              <span class="sr-only sm:not-sr-only">Next</span>
              <ChevronRightIcon />
            </Pagination.Next>
          </li>
        </Pagination.List>
      </Pagination.Root>
    </div>
  )
}

function ChevronLeftIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}
