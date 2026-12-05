import { Popover } from '@subf/ui/popover'

const infoHandle = Popover.createHandle<{ title: string; body: string }>()

export function PopoverDetachedTriggersDemo() {
  return (
    <div class="flex flex-wrap gap-2">
      <Popover.Trigger
        handle={infoHandle}
        payload={{ title: 'Notifications', body: 'You have 3 unread updates.' }}
        class="inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
      >
        Notifications
      </Popover.Trigger>
      <Popover.Trigger
        handle={infoHandle}
        payload={{ title: 'Activity', body: 'All deployments are healthy.' }}
        class="inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
      >
        Activity
      </Popover.Trigger>

      <Popover.Root handle={infoHandle}>
        {({ payload }) => (
          <Popover.Portal>
            <Popover.Positioner sideOffset={8} class="z-50 outline-none">
              <Popover.Popup class="w-60 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
                <Popover.Title class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {payload?.title}
                </Popover.Title>
                <Popover.Description class="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
                  {payload?.body}
                </Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        )}
      </Popover.Root>
    </div>
  )
}
