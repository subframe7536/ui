import { Toggle } from '@subf/ui/toggle'

export function ToggleBasicDemo() {
  return (
    <Toggle
      aria-label="Favorite"
      class="inline-flex h-9 items-center justify-center rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 data-[pressed]:border-neutral-900 data-[pressed]:bg-neutral-900 data-[pressed]:text-white dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:data-[pressed]:border-neutral-100 dark:data-[pressed]:bg-neutral-100 dark:data-[pressed]:text-neutral-900"
    >
      Favorite
    </Toggle>
  )
}
