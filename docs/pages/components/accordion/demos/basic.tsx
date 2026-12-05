import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const ITEMS = [
  {
    value: 'what',
    title: 'What is @subf/ui?',
    content:
      'An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.',
  },
  {
    value: 'styling',
    title: 'How do I style components?',
    content:
      'Use Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.',
  },
  {
    value: 'a11y',
    title: 'Is keyboard navigation built in?',
    content: 'Yes. Arrow keys, Home/End, and ARIA attributes are managed automatically.',
  },
]

export function AccordionBasicDemo() {
  return (
    <Accordion.Root
      defaultValue={['what']}
      class="w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <For each={ITEMS}>
        {(item) => (
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger class="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
                {item.title}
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
