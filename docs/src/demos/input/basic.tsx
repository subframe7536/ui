import { Input } from '@subf/ui/input'
import { createSignal } from 'solid-js'

export function InputBasicDemo() {
  const [value, setValue] = createSignal('')

  return (
    <div class="flex w-full max-w-xs flex-col gap-2">
      <Input
        placeholder="Type something..."
        value={value()}
        onValueChange={(next) => setValue(next)}
        class="h-9 rounded-md border border-zinc-300 bg-transparent px-3 text-sm dark:border-zinc-700"
      />
      <p class="text-xs text-zinc-500 dark:text-zinc-400">Value: {value() || '(empty)'}</p>
    </div>
  )
}
