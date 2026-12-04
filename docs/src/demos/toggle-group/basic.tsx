import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'
import { For } from 'solid-js'

export function ToggleGroupBasicDemo() {
  return (
    <ToggleGroup
      aria-label="Text alignment"
      defaultValue={['left']}
      class="inline-flex rounded-md border border-neutral-300 bg-neutral-50 p-0.5 dark:border-neutral-700 dark:bg-neutral-900"
    >
      <For each={['left', 'center', 'right'] as const}>
        {(align) => (
          <Toggle
            value={align}
            class="rounded px-3 py-1.5 text-sm font-medium capitalize text-neutral-700 transition-colors data-[pressed]:bg-neutral-900 data-[pressed]:text-white dark:text-neutral-200 dark:data-[pressed]:bg-neutral-100 dark:data-[pressed]:text-neutral-900"
          >
            {align}
          </Toggle>
        )}
      </For>
    </ToggleGroup>
  )
}
