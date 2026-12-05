import { ScrollArea } from '@subf/ui/scroll-area'
import { For } from 'solid-js'

const PARAGRAPHS = [
  'ScrollArea exposes --scroll-area-overflow-y-start and --scroll-area-overflow-y-end CSS variables on the viewport.',
  'These variables track how many pixels of content remain scrolled past the top and bottom edges.',
  'By combining them with CSS mask-image, you can smoothly fade in edge gradients only when content actually overflows.',
  'Always provide fallback values such as 0px and 40px so server-rendered HTML displays the mask cleanly before hydration.',
  'Keep scrolling down to see the top fade appear and the bottom fade disappear once you reach the end.',
]

export function ScrollAreaScrollFadeDemo() {
  return (
    <ScrollArea.Root class="relative h-48 w-full max-w-sm overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <ScrollArea.Viewport
        class="size-full overflow-y-scroll"
        style={{
          'mask-image':
            'linear-gradient(to bottom, transparent 0, black min(40px, var(--scroll-area-overflow-y-start, 0px)), black calc(100% - min(40px, var(--scroll-area-overflow-y-end, 40px))), transparent 100%)',
          'mask-repeat': 'no-repeat',
        }}
      >
        <ScrollArea.Content class="flex flex-col gap-3 p-4 text-sm text-neutral-700 dark:text-neutral-300">
          <For each={PARAGRAPHS}>{(text) => <p>{text}</p>}</For>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" class="flex w-2.5 touch-none select-none p-0.5">
        <ScrollArea.Thumb class="flex-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}
