import { OTPField } from '@subf/ui/otp-field'
import { For } from 'solid-js'

export function OTPFieldAlphanumericDemo() {
  return (
    <OTPField.Root length={6} validationType="alphanumeric" class="flex items-center gap-2">
      <For each={[0, 1, 2, 3, 4, 5]}>
        {() => (
          <OTPField.Input class="size-10 rounded-lg border border-neutral-300 bg-white text-center font-mono text-sm uppercase text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300" />
        )}
      </For>
    </OTPField.Root>
  )
}
