import { Popover } from '@subf/ui/popover'

export function PopoverOpenOnHoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={200}
        class="inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900"
      >
        Hover or click
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8} class="z-50 outline-none">
          <Popover.Popup class="w-64 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
            <Popover.Title class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Hover Popover
            </Popover.Title>
            <Popover.Description class="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
              Opens on pointer hover after 200ms and also supports click and keyboard activation.
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
