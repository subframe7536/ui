import { ScrollArea } from '@subf/ui/scroll-area'

export function ScrollAreaBasicDemo() {
  return (
    <ScrollArea.Root class="h-44 w-full max-w-sm rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <ScrollArea.Viewport class="h-full w-full overscroll-contain rounded-lg p-4 focus-visible:outline-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100">
        <ScrollArea.Content class="flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-300">
          <p>
            ScrollArea replaces native browser scrollbars with customizable, accessible primitives
            while preserving native scrolling physics and keyboard navigation.
          </p>
          <p>
            Overflow data attributes and CSS variables automatically track scroll edges so you can
            render scroll shadows, fade masks, or sticky headers with pure CSS.
          </p>
          <p>
            Inline scrollbar-hiding styles respect CSPProvider nonces and disableStyleElements
            configuration out of the box.
          </p>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar class="m-1 flex w-1.5 justify-center rounded-full bg-neutral-200/70 opacity-0 transition-opacity data-[hovering]:opacity-100 data-[scrolling]:opacity-100 dark:bg-neutral-800">
        <ScrollArea.Thumb class="w-full rounded-full bg-neutral-500 dark:bg-neutral-400" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}
