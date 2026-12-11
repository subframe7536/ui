import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'reports', label: 'Reports' },
] as const

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlFollowHoverDemo() {
  return (
    <SegmentedControl.Root aria-label="Section" defaultValue="overview" class={rootClass}>
      <SegmentedControl.Indicator followHover class={indicatorClass} />
      <For each={OPTIONS}>
        {(item) => (
          <SegmentedControl.Item value={item.value} class={itemClass}>
            {item.label}
          </SegmentedControl.Item>
        )}
      </For>
    </SegmentedControl.Root>
  )
}
