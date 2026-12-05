import { NumberField } from '@subf/ui/number-field'

export function NumberFieldBasicDemo() {
  return (
    <NumberField.Root defaultValue={100} class="flex flex-col items-start gap-1.5">
      <NumberField.ScrubArea class="cursor-ew-resize select-none">
        <label class="cursor-ew-resize text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Amount
        </label>
        <NumberField.ScrubAreaCursor class="drop-shadow-sm">
          <span class="text-xs font-bold text-zinc-900 dark:text-zinc-100">↔</span>
        </NumberField.ScrubAreaCursor>
      </NumberField.ScrubArea>
      <NumberField.Group class="flex">
        <NumberField.Decrement class="flex size-9 items-center justify-center rounded-l-md border border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
          -
        </NumberField.Decrement>
        <NumberField.Input class="h-9 w-24 border-y border-zinc-300 bg-white text-center text-sm tabular-nums text-zinc-900 focus:z-10 focus:outline-2 focus:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
        <NumberField.Increment class="flex size-9 items-center justify-center rounded-r-md border border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
          +
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}
