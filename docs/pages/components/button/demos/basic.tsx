import { Button } from '@subf/ui/button'
import { createSignal } from 'solid-js'

export function ButtonBasicDemo() {
  const [count, setCount] = createSignal(0)
  const [disabled, setDisabled] = createSignal(false)

  return (
    <div class="flex flex-wrap items-center gap-3">
      <Button
        disabled={disabled()}
        focusableWhenDisabled
        onClick={() => setCount((c) => c + 1)}
        class={(state) => [
          'px-3.5 py-2 rounded-md text-sm font-medium border transition-colors',
          state.disabled
            ? 'bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed dark:bg-zinc-800 dark:text-zinc-500 dark:border-zinc-700'
            : 'bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800 cursor-pointer dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100',
        ]}
      >
        Clicked {count()} times
      </Button>
      <Button
        onClick={() => setDisabled((d) => !d)}
        class="px-3 py-2 rounded-md text-sm border border-zinc-300 hover:bg-zinc-100 cursor-pointer dark:border-zinc-700 dark:hover:bg-zinc-800"
      >
        {disabled() ? 'Enable' : 'Disable'}
      </Button>
    </div>
  )
}
