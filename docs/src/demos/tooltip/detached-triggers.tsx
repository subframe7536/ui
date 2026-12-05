import { Tooltip } from '@subf/ui/tooltip'

const tipHandle = Tooltip.createHandle<string>()

export function TooltipDetachedTriggersDemo() {
  return (
    <Tooltip.Provider>
      <div class="flex items-center gap-2">
        <Tooltip.Trigger
          handle={tipHandle}
          payload="Bold (Ctrl+B)"
          class="flex size-9 items-center justify-center rounded-lg border border-neutral-300 bg-white text-sm font-bold text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
        >
          B
        </Tooltip.Trigger>
        <Tooltip.Trigger
          handle={tipHandle}
          payload="Italic (Ctrl+I)"
          class="flex size-9 items-center justify-center rounded-lg border border-neutral-300 bg-white text-sm italic text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
        >
          I
        </Tooltip.Trigger>
        <Tooltip.Trigger
          handle={tipHandle}
          payload="Underline (Ctrl+U)"
          class="flex size-9 items-center justify-center rounded-lg border border-neutral-300 bg-white text-sm underline text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
        >
          U
        </Tooltip.Trigger>

        <Tooltip.Root handle={tipHandle}>
          {({ payload }) => (
            <Tooltip.Portal>
              <Tooltip.Positioner sideOffset={8} class="z-50 outline-none">
                <Tooltip.Popup class="rounded-md bg-neutral-900 px-2.5 py-1 text-xs text-white shadow-md dark:bg-neutral-100 dark:text-neutral-900">
                  {payload}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  )
}
