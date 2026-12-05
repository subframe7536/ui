import { OTPField } from '@subf/ui/otp-field'
import { For } from 'solid-js'

export function OTPFieldGroupedDemo() {
  return (
    <OTPField.Root length={6} class="flex items-center gap-2">
      <div class="flex items-center gap-1.5">
        <For each={[0, 1, 2]}>
          {() => (
            <OTPField.Input class="size-10 rounded-lg border border-neutral-300 bg-white text-center font-mono text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300" />
          )}
        </For>
      </div>
      <OTPField.Separator class="text-neutral-400">-</OTPField.Separator>
      <div class="flex items-center gap-1.5">
        <For each={[3, 4, 5]}>
          {() => (
            <OTPField.Input class="size-10 rounded-lg border border-neutral-300 bg-white text-center font-mono text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300" />
          )}
        </For>
      </div>
    </OTPField.Root>
  )
}
