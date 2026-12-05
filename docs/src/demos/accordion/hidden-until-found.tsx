import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const ITEMS = [
  {
    value: 'shipping',
    title: 'How long does shipping take?',
    content: 'Standard orders arrive within 3 to 5 business days with live tracking updates.',
  },
  {
    value: 'returns',
    title: 'What is the return policy?',
    content:
      'Items can be returned within 30 days of delivery with no restocking fee on unopened packages.',
  },
  {
    value: 'support',
    title: 'How can I contact support?',
    content: 'Reach out anytime through the help center or email support@example.com.',
  },
]

export function AccordionHiddenUntilFoundDemo() {
  return (
    <Accordion.Root
      hiddenUntilFound
      class="w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <For each={ITEMS}>
        {(item) => (
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger class="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
                <span>{item.title}</span>
                <span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel class="px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300">
              {item.content}
            </Accordion.Panel>
          </Accordion.Item>
        )}
      </For>
    </Accordion.Root>
  )
}
