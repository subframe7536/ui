import { Switch } from '@subf/ui/switch'

export function SwitchBasicDemo() {
  return (
    <label class="inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-neutral-800 dark:text-neutral-200">
      <Switch.Root
        defaultChecked
        class="relative inline-flex h-6 w-11 items-center rounded-full bg-neutral-300 p-0.5 transition-colors data-[checked]:bg-neutral-900 dark:bg-neutral-700 dark:data-[checked]:bg-neutral-100"
      >
        <Switch.Thumb class="block h-5 w-5 rounded-full bg-white shadow transition-transform data-[checked]:translate-x-5 dark:bg-neutral-900" />
      </Switch.Root>
      Notifications
    </label>
  )
}
