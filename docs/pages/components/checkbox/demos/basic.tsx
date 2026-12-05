import { Checkbox } from '@subf/ui/checkbox'

export function CheckboxBasicDemo() {
  return (
    <label class="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200">
      <Checkbox.Root
        defaultChecked
        class="flex size-5 items-center justify-center rounded border border-neutral-400 bg-white text-white transition-colors data-[checked]:(border-neutral-900 bg-neutral-900) dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100)"
      >
        <Checkbox.Indicator class="flex items-center justify-center">
          <span class="i-lucide:check block size-3.5" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      Enable notifications
    </label>
  )
}
