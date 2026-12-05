import { OTPField } from '@subf/ui/otp-field'
import { createSignal } from 'solid-js'

export function OTPFieldBasicDemo() {
  const [value, setValue] = createSignal('')
  const [completed, setCompleted] = createSignal('')

  return (
    <div class="flex flex-col gap-3">
      <OTPField.Root
        length={6}
        value={value()}
        onValueChange={(next) => setValue(next)}
        onValueComplete={(next) => setCompleted(next)}
        aria-label="One-time verification code"
        class="flex items-center gap-2"
      >
        <div class="flex items-center gap-1.5">
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
        </div>
        <OTPField.Separator class="text-zinc-400">-</OTPField.Separator>
        <div class="flex items-center gap-1.5">
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
          <OTPField.Input class="h-10 w-10 rounded-md border border-zinc-300 bg-transparent text-center font-mono text-base focus:outline-2 focus:outline-blue-500 dark:border-zinc-700" />
        </div>
      </OTPField.Root>
      <p class="text-xs text-zinc-500 dark:text-zinc-400">
        Value: {value() || '(empty)'}
        {completed() ? ` (completed: ${completed()})` : ''}
      </p>
    </div>
  )
}
