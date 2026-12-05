import { PreviewCard } from '@subf/ui/preview-card'

const cardHandle = PreviewCard.createHandle<{ title: string; summary: string }>()

export function PreviewCardDetachedTriggersDemo() {
  return (
    <div class="flex flex-wrap items-center gap-4 text-sm text-neutral-700 dark:text-neutral-300">
      <PreviewCard.Trigger
        handle={cardHandle}
        href="#solid"
        payload={{
          title: 'SolidJS 2.0',
          summary: 'Fine-grained reactive UI library with zero virtual DOM overhead.',
        }}
        class="underline decoration-neutral-400 underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
      >
        SolidJS 2.0
      </PreviewCard.Trigger>
      <PreviewCard.Trigger
        handle={cardHandle}
        href="#base-ui"
        payload={{
          title: 'Base UI',
          summary: 'Unstyled, accessible UI primitives designed for full styling control.',
        }}
        class="underline decoration-neutral-400 underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
      >
        Base UI
      </PreviewCard.Trigger>

      <PreviewCard.Root handle={cardHandle}>
        {({ payload }) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner sideOffset={8} class="z-50 outline-none">
              <PreviewCard.Popup class="w-64 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
                <p class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {payload?.title}
                </p>
                <p class="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
                  {payload?.summary}
                </p>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </div>
  )
}
