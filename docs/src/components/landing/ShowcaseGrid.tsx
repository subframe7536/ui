import type { JSX } from '@solidjs/web'
import { Checkbox } from '@subf/ui/checkbox'
import { Dialog } from '@subf/ui/dialog'
import { Popover } from '@subf/ui/popover'
import { Select } from '@subf/ui/select'
import { Slider } from '@subf/ui/slider'
import { Switch } from '@subf/ui/switch'
import { Tabs } from '@subf/ui/tabs'
import { For, createSignal } from 'solid-js'

import { withBase } from '../../base'

const STYLING_OPTIONS = [
  { label: 'UnoCSS', value: 'unocss' },
  { label: 'Tailwind CSS', value: 'tailwind' },
  { label: 'CSS Modules', value: 'css-modules' },
  { label: 'Plain CSS', value: 'plain-css' },
] as const

const showcaseButtonClass =
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-3.5 text-[0.8125rem] font-medium text-[var(--color-foreground)] shadow-[var(--shadow-1)] select-none transition-colors hover:bg-[var(--gray-s2)] active:bg-[var(--gray-c1)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)'

function CardHeader(props: { title: string; subtitle: string; href: string }): JSX.Element {
  return (
    <div class="flex items-start justify-between gap-3 border-b border-[var(--color-border)] px-5 py-3.5">
      <div>
        <h3 class="text-[0.875rem] font-semibold text-[var(--color-foreground)]">{props.title}</h3>
        <p class="mt-0.5 text-[0.75rem] text-[var(--gray-t1)]">{props.subtitle}</p>
      </div>
      <a
        href={withBase(props.href)}
        class="inline-flex shrink-0 items-center gap-1 rounded-[6px] px-2 py-1 text-[0.75rem] font-medium text-[var(--gray-t1)] transition-colors hover:(bg-[var(--gray-c1)] text-[var(--color-foreground)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-1)"
      >
        <span>Docs</span>
        <span class="i-lucide:arrow-up-right size-3.5" />
      </a>
    </div>
  )
}

export function ShowcaseGrid(): JSX.Element {
  const [opacity, setOpacity] = createSignal(72)

  return (
    <section class="mt-20">
      <div class="max-w-2xl">
        <h2 class="text-[1.5rem] font-bold tracking-[-0.02em] text-[var(--color-foreground)] sm:text-[1.75rem]">
          Try the components live
        </h2>
        <p class="mt-2 text-[0.9375rem] leading-6 text-[var(--gray-t1)]">
          Click, drag, or navigate with your keyboard. Every widget below is built directly with{' '}
          <code class="docs-inline-code">@subf/ui</code>.
        </p>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div class="flex flex-col rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)]">
          <CardHeader
            title="Dialog & Popover"
            subtitle="Focus trapping, Escape to close, and smooth CSS transitions"
            href="/components/dialog"
          />
          <div class="flex flex-1 flex-wrap items-center justify-center gap-3 p-6 sm:min-h-48">
            <Dialog.Root>
              <Dialog.Trigger class={showcaseButtonClass}>
                <span class="i-lucide:panel-top size-3.5 text-[var(--gray-t1)]" />
                <span>Open Dialog</span>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
                <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <Dialog.Popup class="w-full max-w-md rounded-[12px] border border-[var(--color-border)] bg-[var(--color-popup)] p-6 text-[var(--color-foreground)] shadow-[var(--shadow-4)] transition-[transform,opacity] duration-150 ease-out data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
                    <Dialog.Title class="text-[1rem] font-bold text-[var(--color-foreground)]">
                      Keyboard &amp; focus handled
                    </Dialog.Title>
                    <Dialog.Description class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
                      Focus stays inside this dialog while it is open, and returns to the button
                      when you press Escape or click Close.
                    </Dialog.Description>
                    <div class="mt-6 flex justify-end gap-2">
                      <Dialog.Close class={showcaseButtonClass}>Close</Dialog.Close>
                    </div>
                  </Dialog.Popup>
                </Dialog.Viewport>
              </Dialog.Portal>
            </Dialog.Root>

            <Popover.Root>
              <Popover.Trigger class={showcaseButtonClass}>
                <span class="i-lucide:message-square size-3.5 text-[var(--gray-t1)]" />
                <span>Open Popover</span>
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner sideOffset={8} class="z-40 outline-none">
                  <Popover.Popup class="w-64 origin-[var(--transform-origin)] rounded-[10px] border border-[var(--color-border)] bg-[var(--color-popup)] p-4 text-[var(--color-foreground)] shadow-[var(--shadow-4)] transition-[transform,opacity] duration-150 ease-out data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
                    <Popover.Title class="text-[0.875rem] font-semibold text-[var(--color-foreground)]">
                      Smart positioning
                    </Popover.Title>
                    <Popover.Description class="mt-1 text-[0.8125rem] leading-5 text-[var(--gray-t1)]">
                      Automatically stays in view and flips if there is not enough room on screen.
                    </Popover.Description>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </div>
        </div>

        <div class="flex flex-col rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)]">
          <CardHeader
            title="Select"
            subtitle="Accessible dropdown with arrow-key navigation and typeahead"
            href="/components/select"
          />
          <div class="flex flex-1 items-center justify-center p-6 sm:min-h-48">
            <div class="flex w-full max-w-64 flex-col gap-1.5">
              <Select.Root items={STYLING_OPTIONS} defaultValue="unocss">
                <Select.Label class="text-[0.75rem] font-medium text-[var(--gray-t1)]">
                  Preferred styling tool
                </Select.Label>
                <Select.Trigger class="flex h-9 w-full items-center justify-between gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-3 text-[0.8125rem] text-[var(--color-foreground)] shadow-[var(--shadow-1)] select-none transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)">
                  <Select.Value placeholder="Choose a styling tool" />
                  <Select.Icon class="text-[var(--gray-t1)]">
                    <span class="i-lucide:chevrons-up-down size-3.5" />
                  </Select.Icon>
                </Select.Trigger>
                <Select.Portal>
                  <Select.Positioner sideOffset={6} class="z-40 outline-none">
                    <Select.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-[10px] border border-[var(--color-border)] bg-[var(--color-popup)] p-1 text-[var(--color-foreground)] shadow-[var(--shadow-4)] transition-[transform,opacity] duration-150 ease-out data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
                      <Select.List class="max-h-[var(--available-height)] overflow-y-auto outline-none">
                        <For each={STYLING_OPTIONS}>
                          {(item) => (
                            <Select.Item
                              value={item.value}
                              class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-[6px] px-2 py-1.5 text-[0.8125rem] outline-none select-none data-[highlighted]:bg-[var(--gray-c1)]"
                            >
                              <Select.ItemIndicator class="col-start-1 flex items-center justify-center text-[var(--color-foreground)]">
                                <span class="i-lucide:check size-3.5" />
                              </Select.ItemIndicator>
                              <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                            </Select.Item>
                          )}
                        </For>
                      </Select.List>
                    </Select.Popup>
                  </Select.Positioner>
                </Select.Portal>
              </Select.Root>
            </div>
          </div>
        </div>

        <div class="flex flex-col rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)]">
          <CardHeader
            title="Form Controls"
            subtitle="Switch, Checkbox, and Slider with reactive state"
            href="/components/switch"
          />
          <div class="flex flex-1 items-center justify-center p-6 sm:min-h-48">
            <div class="flex w-full max-w-72 flex-col gap-4 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-content)] p-4">
              <label class="flex cursor-pointer items-center justify-between gap-3 text-[0.8125rem] text-[var(--color-foreground)] select-none">
                <span>Enable notifications</span>
                <Switch.Root
                  defaultChecked
                  class="flex h-5 w-9 shrink-0 items-center rounded-full border border-[var(--color-border)] bg-[var(--gray-c2)] p-0.5 transition-colors duration-150 data-[checked]:(border-transparent bg-[var(--color-foreground)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
                >
                  <Switch.Thumb class="size-3.5 rounded-full bg-[var(--color-content)] shadow-[var(--shadow-1)] transition-transform duration-150 data-[checked]:translate-x-4" />
                </Switch.Root>
              </label>

              <label class="flex cursor-pointer items-center gap-2.5 text-[0.8125rem] text-[var(--color-foreground)] select-none">
                <Checkbox.Root
                  defaultChecked
                  class="flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-[var(--gray-c3)] bg-[var(--color-content)] text-[var(--color-content)] transition-colors data-[checked]:(border-[var(--color-foreground)] bg-[var(--color-foreground)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
                >
                  <Checkbox.Indicator class="flex items-center justify-center data-[unchecked]:hidden">
                    <span class="i-lucide:check size-3" />
                  </Checkbox.Indicator>
                </Checkbox.Root>
                <span>Send weekly summary email</span>
              </label>

              <div class="pt-1">
                <div class="mb-1.5 flex items-center justify-between text-[0.75rem]">
                  <span class="text-[var(--gray-t1)]">Backdrop opacity</span>
                  <span class="font-mono text-[var(--color-foreground)]">{opacity()}%</span>
                </div>
                <Slider.Root
                  value={opacity()}
                  onValueChange={(next) => {
                    const value = Array.isArray(next) ? (next[0] ?? 72) : next
                    setOpacity(value)
                  }}
                >
                  <Slider.Control class="flex w-full touch-none items-center py-2 select-none">
                    <Slider.Track class="h-1.5 w-full rounded-full bg-[var(--gray-c2)]">
                      <Slider.Indicator class="rounded-full bg-[var(--color-foreground)]" />
                      <Slider.Thumb
                        aria-label="Backdrop opacity"
                        class="size-4 rounded-full border border-[var(--color-foreground)] bg-[var(--color-content)] shadow-[var(--shadow-1)] has-[:focus-visible]:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
                      />
                    </Slider.Track>
                  </Slider.Control>
                </Slider.Root>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-col rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)]">
          <CardHeader
            title="Tabs"
            subtitle="Animated active indicator with roving keyboard focus"
            href="/components/tabs"
          />
          <div class="flex flex-1 items-center justify-center p-6 sm:min-h-48">
            <Tabs.Root defaultValue="unstyled" class="w-full max-w-80">
              <Tabs.List class="relative z-0 inline-flex w-full rounded-[8px] border border-[var(--color-border)] bg-[var(--gray-s2)] p-1">
                <Tabs.Tab
                  value="unstyled"
                  class="relative z-1 flex-1 rounded-[6px] px-2.5 py-1.5 text-[0.8125rem] font-medium text-[var(--gray-t1)] outline-none select-none transition-colors hover:text-[var(--color-foreground)] data-[active]:text-[var(--color-foreground)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)"
                >
                  Unstyled
                </Tabs.Tab>
                <Tabs.Tab
                  value="accessible"
                  class="relative z-1 flex-1 rounded-[6px] px-2.5 py-1.5 text-[0.8125rem] font-medium text-[var(--gray-t1)] outline-none select-none transition-colors hover:text-[var(--color-foreground)] data-[active]:text-[var(--color-foreground)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)"
                >
                  Accessible
                </Tabs.Tab>
                <Tabs.Tab
                  value="solid"
                  class="relative z-1 flex-1 rounded-[6px] px-2.5 py-1.5 text-[0.8125rem] font-medium text-[var(--gray-t1)] outline-none select-none transition-colors hover:text-[var(--color-foreground)] data-[active]:text-[var(--color-foreground)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)"
                >
                  Solid 2
                </Tabs.Tab>
                <Tabs.Indicator class="absolute top-1 left-0 z-0 h-[calc(100%-0.5rem)] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-[6px] bg-[var(--color-content)] shadow-[var(--shadow-1)] transition-[translate,width] duration-150 ease-out" />
              </Tabs.List>

              <div class="mt-3 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-content)] p-4 text-[0.8125rem] leading-6 text-[var(--gray-t1)]">
                <Tabs.Panel value="unstyled" class="[&[hidden]]:hidden">
                  Zero default themes to fight. Style every part with UnoCSS, Tailwind, or plain
                  CSS.
                </Tabs.Panel>
                <Tabs.Panel value="accessible" class="[&[hidden]]:hidden">
                  Try pressing the Left and Right arrow keys on the tabs above — keyboard navigation
                  is built in.
                </Tabs.Panel>
                <Tabs.Panel value="solid" class="[&[hidden]]:hidden">
                  Powered by SolidJS 2.0 signals so only the exact DOM nodes that change ever
                  update.
                </Tabs.Panel>
              </div>
            </Tabs.Root>
          </div>
        </div>
      </div>
    </section>
  )
}
