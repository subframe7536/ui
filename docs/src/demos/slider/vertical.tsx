import { Slider } from '@subf/ui/slider'

export function SliderVerticalDemo() {
  return (
    <Slider.Root
      defaultValue={40}
      orientation="vertical"
      class="flex h-40 items-center justify-center"
    >
      <Slider.Control class="relative flex h-full w-6 touch-none select-none justify-center">
        <Slider.Track class="relative h-full w-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800">
          <Slider.Indicator class="absolute w-full rounded-full bg-neutral-900 dark:bg-neutral-100" />
          <Slider.Thumb
            aria-label="Volume"
            class="size-4 rounded-full border border-neutral-900 bg-white shadow dark:border-neutral-100 dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}
