import { ScrollArea } from '@subf/ui/scroll-area'
import { For } from 'solid-js'

const ROWS = Array.from({ length: 12 }, (_, r) => r + 1)
const COLS = Array.from({ length: 8 }, (_, c) => c + 1)

export function ScrollAreaBothDemo() {
  return (
    <ScrollArea.Root class="relative h-56 w-72 overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <ScrollArea.Viewport class="size-full overflow-scroll">
        <ScrollArea.Content class="w-max p-3">
          <div class="grid grid-cols-8 gap-2">
            <For each={ROWS}>
              {(row) => (
                <For each={COLS}>
                  {(col) => (
                    <div class="flex h-10 w-16 items-center justify-center rounded border border-neutral-200 bg-neutral-50 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                      {row},{col}
                    </div>
                  )}
                </For>
              )}
            </For>
          </div>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        orientation="vertical"
        class="flex w-2.5 touch-none select-none p-0.5 transition-opacity"
      >
        <ScrollArea.Thumb class="flex-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar
        orientation="horizontal"
        class="flex h-2.5 touch-none select-none flex-col p-0.5 transition-opacity"
      >
        <ScrollArea.Thumb class="flex-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner class="bg-neutral-100 dark:bg-neutral-900" />
    </ScrollArea.Root>
  )
}
