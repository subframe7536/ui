import { Carousel } from '@subf/ui/carousel'
import { For, createSignal, createUniqueId } from 'solid-js'

const SLIDES = [
  { id: '01', title: 'Overview', subtitle: 'Configure how many slides move per step' },
  { id: '02', title: 'Multi-step', subtitle: 'Jump across multiple slides in one motion' },
  { id: '03', title: 'Scroll Snap', subtitle: 'Smooth native CSS scroll-snap alignment' },
  { id: '04', title: 'Draggable', subtitle: 'Toggle pointer dragging on or off anytime' },
  { id: '05', title: 'Gooey Dots', subtitle: 'Indicator translates as a whole with sticky motion' },
  { id: '06', title: 'Accessible', subtitle: 'Full keyboard, ARIA, and reduced-motion support' },
]

const STEP_OPTIONS = [1, 2, 3] as const

const TRIGGER_CLASS =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

const CONTROL_BUTTON_CLASS =
  'inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950'

export function CarouselStepDemo() {
  const [step, setStep] = createSignal<number>(2)
  const [draggable, setDraggable] = createSignal(true)
  const gooeyFilterId = `carousel-indicator-gooey-${createUniqueId()}`

  return (
    <div class="w-full max-w-md space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-1.5">
          <span class="text-neutral-600 dark:text-neutral-400">Step</span>
          <For each={STEP_OPTIONS}>
            {(value) => (
              <button
                type="button"
                class={CONTROL_BUTTON_CLASS}
                aria-pressed={step() === value ? 'true' : 'false'}
                data-active={step() === value ? '' : undefined}
                onClick={() => setStep(value)}
              >
                {value}
              </button>
            )}
          </For>
        </div>

        <button
          type="button"
          class={CONTROL_BUTTON_CLASS}
          aria-pressed={draggable() ? 'true' : 'false'}
          data-active={draggable() ? '' : undefined}
          onClick={() => setDraggable((prev) => !prev)}
        >
          {draggable() ? 'Draggable: On' : 'Draggable: Off'}
        </button>
      </div>

      <Carousel.Root
        aria-label="Multi-step slides"
        step={step()}
        draggable={draggable()}
        class="space-y-3"
      >
        <Carousel.Viewport class="border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[draggable]:cursor-grab data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900">
          <Carousel.Track>
            <For each={SLIDES}>
              {(slide) => (
                <Carousel.Item class="flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none">
                  <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {slide.id}
                  </span>
                  <span class="text-lg font-medium text-neutral-950 dark:text-white">
                    {slide.title}
                  </span>
                  <span class="text-sm text-neutral-600 dark:text-neutral-300">
                    {slide.subtitle}
                  </span>
                </Carousel.Item>
              )}
            </For>
          </Carousel.Track>
        </Carousel.Viewport>

        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-1.5">
            <Carousel.Previous aria-label="Previous slides" class={TRIGGER_CLASS}>
              <ChevronLeftIcon />
            </Carousel.Previous>
            <Carousel.Next aria-label="Next slides" class={TRIGGER_CLASS}>
              <ChevronRightIcon />
            </Carousel.Next>
          </div>

          <svg width="0" height="0" aria-hidden="true" class="pointer-events-none absolute">
            <defs>
              <filter id={gooeyFilterId} x="-20%" y="-60%" width="140%" height="220%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                  result="goo"
                />
              </filter>
            </defs>
          </svg>

          <Carousel.IndicatorGroup class="relative flex items-center gap-2.5">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 flex items-center gap-2.5"
              style={{ filter: `url(#${gooeyFilterId})` }}
            >
              <For each={SLIDES}>
                {() => (
                  <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                )}
              </For>
              <span
                class="absolute top-0 left-0 h-2.5 w-2.5 rounded-full bg-neutral-950 will-change-transform dark:bg-white"
                style={{
                  transform:
                    'translateX(calc(var(--carousel-progress, 0) * (var(--carousel-count, 1) - 1) * 1.25rem))',
                }}
              />
            </div>

            <For each={SLIDES}>
              {(slide, idx) => (
                <Carousel.Indicator
                  index={idx()}
                  aria-label={`Go to slide ${idx() + 1}: ${slide.title}`}
                  class="relative z-1 h-2.5 w-2.5 cursor-pointer rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
                />
              )}
            </For>
          </Carousel.IndicatorGroup>
        </div>
      </Carousel.Root>
    </div>
  )
}

function ChevronLeftIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}
