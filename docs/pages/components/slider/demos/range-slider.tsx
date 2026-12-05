import { Slider } from '@subf/ui/slider'
import { createSignal } from 'solid-js'

export function SliderRangeDemo() {
  const [value, setValue] = createSignal<Array<number>>([25, 75])

  return (
    <Slider.Root
      value={value()}
      onValueChange={(next) => setValue([...next])}
      class="flex w-full max-w-xs flex-col gap-2"
    >
      <div class="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
        <span>Price range</span>
        <Slider.Value class="font-mono font-medium text-neutral-900 dark:text-neutral-100" />
      </div>
      <Slider.Control class="relative flex h-6 touch-none select-none items-center">
        <Slider.Track class="relative h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800">
          <Slider.Indicator class="absolute h-full rounded-full bg-neutral-900 dark:bg-neutral-100" />
          <Slider.Thumb
            index={0}
            aria-label="Minimum price"
            class="size-4 rounded-full border border-neutral-900 bg-white shadow dark:border-neutral-100 dark:bg-neutral-950"
          />
          <Slider.Thumb
            index={1}
            aria-label="Maximum price"
            class="size-4 rounded-full border border-neutral-900 bg-white shadow dark:border-neutral-100 dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}
