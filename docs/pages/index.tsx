import type { JSX } from '@solidjs/web'
import { defineRoute } from 'solid-file-router'
import { For } from 'solid-js'

import { withBase } from '../src/base'
import { CodePreview } from '../src/components/landing/CodePreview'
import { InstallBar } from '../src/components/landing/InstallBar'
import { LandingFaq } from '../src/components/landing/LandingFaq'
import { ShowcaseGrid } from '../src/components/landing/ShowcaseGrid'

export const route = defineRoute({
  metadata: {
    title: '@subf/ui — Unstyled UI Components for SolidJS 2.0',
    description:
      'Accessible, unstyled UI components built natively for SolidJS 2.0. Keep full control over your styles while keyboard navigation, focus management, and ARIA semantics work out of the box.',
  },
})

const FEATURES = [
  {
    icon: 'i-lucide:zap',
    title: 'Made for SolidJS 2.0',
    description:
      'Written natively for SolidJS 2.0 with fine-grained updates and zero React adapter overhead, so components feel fast and idiomatic.',
  },
  {
    icon: 'i-lucide:paintbrush',
    title: 'Style it your way',
    description:
      'Zero CSS shipped. Pair with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS using simple data-* state attributes.',
  },
  {
    icon: 'i-lucide:accessibility',
    title: 'Accessibility built in',
    description:
      'Keyboard navigation, focus trapping, screen reader labels, and nested popup layers work reliably out of the box.',
  },
  {
    icon: 'i-lucide:package-check',
    title: 'Light & tree-shakeable',
    description:
      'Import individual components like @subf/ui/dialog and ship only what you use, with only @floating-ui/dom as a runtime dependency.',
  },
] as const

const COMPONENT_GROUPS = [
  {
    title: 'Overlays',
    items: [
      { label: 'Dialog', href: '/components/dialog' },
      { label: 'Alert Dialog', href: '/components/alert-dialog' },
      { label: 'Drawer', href: '/components/drawer' },
      { label: 'Popover', href: '/components/popover' },
      { label: 'Tooltip', href: '/components/tooltip' },
      { label: 'Toast', href: '/components/toast' },
    ],
  },
  {
    title: 'Forms & Inputs',
    items: [
      { label: 'Select', href: '/components/select' },
      { label: 'Combobox', href: '/components/combobox' },
      { label: 'Autocomplete', href: '/components/autocomplete' },
      { label: 'Switch', href: '/components/switch' },
      { label: 'Checkbox', href: '/components/checkbox' },
      { label: 'Slider', href: '/components/slider' },
      { label: 'Number Field', href: '/components/number-field' },
      { label: 'OTP Field', href: '/components/otp-field' },
    ],
  },
  {
    title: 'Navigation & Menus',
    items: [
      { label: 'Menu', href: '/components/menu' },
      { label: 'Context Menu', href: '/components/context-menu' },
      { label: 'Menubar', href: '/components/menubar' },
      { label: 'Navigation Menu', href: '/components/navigation-menu' },
      { label: 'Tabs', href: '/components/tabs' },
      { label: 'Toolbar', href: '/components/toolbar' },
    ],
  },
  {
    title: 'Layout & Feedback',
    items: [
      { label: 'Accordion', href: '/components/accordion' },
      { label: 'Collapsible', href: '/components/collapsible' },
      { label: 'Scroll Area', href: '/components/scroll-area' },
      { label: 'Progress', href: '/components/progress' },
      { label: 'Meter', href: '/components/meter' },
      { label: 'Avatar', href: '/components/avatar' },
    ],
  },
] as const

const HANDBOOK_LINKS = [
  {
    title: 'Styling',
    description:
      'Style open, checked, and disabled states with data-* attributes and CSS variables.',
    href: '/handbook/styling',
  },
  {
    title: 'Animation',
    description: 'Add smooth enter and exit transitions using CSS with zero extra dependencies.',
    href: '/handbook/animation',
  },
  {
    title: 'Composition',
    description: 'Replace rendered elements and combine parts cleanly with the render prop.',
    href: '/handbook/composition',
  },
  {
    title: 'Forms',
    description:
      'Connect native browser validation, field labels, and error messages effortlessly.',
    href: '/handbook/forms',
  },
] as const

export default function LandingPage(): JSX.Element {
  return (
    <div class="mx-auto max-w-[1040px] px-6 pb-20 pt-14 sm:px-10 sm:pt-20">
      <section class="max-w-3xl">
        <a
          href="https://github.com/subframe7536/ui/releases"
          target="_blank"
          rel="noopener noreferrer"
          class="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--gray-s2)] px-3 py-1 text-[0.75rem] text-[var(--gray-t1)] transition-colors hover:(bg-[var(--gray-c1)] text-[var(--color-foreground)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
        >
          <span class="size-1.5 rounded-full bg-[var(--green-t1)]" />
          <span>v0.1.0 · Built for SolidJS 2.0</span>
          <span class="i-lucide:arrow-up-right size-3" />
        </a>

        <h1 class="text-4xl font-bold tracking-[-0.03em] text-[var(--color-foreground)] sm:text-[3.25rem] sm:leading-[1.08] [text-wrap:balance]">
          Unstyled UI components for SolidJS 2.0
        </h1>

        <p class="mt-5 max-w-2xl text-[1.0625rem] leading-7 text-[var(--gray-t1)] sm:text-[1.125rem]">
          Accessible, customizable building blocks for your design system.{' '}
          <strong class="font-semibold text-[var(--color-foreground)]">@subf/ui</strong> handles the
          tricky interactions, keyboard navigation, and focus management — while you own every pixel
          of the design.
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={withBase('/overview/quick-start')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[var(--color-foreground)] px-4 text-[0.875rem] font-medium text-[var(--color-content)] transition-opacity hover:opacity-90 focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Quick Start</span>
            <span class="i-lucide:arrow-right size-4" />
          </a>
          <a
            href={withBase('/components/dialog')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-4 text-[0.875rem] font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Browse 38 Components</span>
          </a>
        </div>

        <InstallBar />
      </section>

      <ShowcaseGrid />

      <section class="mt-20 border-t border-[var(--color-border)] pt-16">
        <div class="max-w-2xl">
          <h2 class="text-[1.5rem] font-bold tracking-[-0.02em] text-[var(--color-foreground)] sm:text-[1.75rem]">
            Focus on your product, not UI plumbing
          </h2>
          <p class="mt-2 text-[0.9375rem] leading-6 text-[var(--gray-t1)]">
            Building accessible dialogs, menus, and form controls from scratch takes weeks. Start
            with tested primitives instead.
          </p>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <For each={FEATURES}>
            {(feature) => (
              <div class="rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)] p-5">
                <div class="mb-3 inline-flex size-8 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] text-[var(--color-foreground)]">
                  <span class={`${feature.icon} size-4`} />
                </div>
                <h3 class="text-[0.9375rem] font-semibold text-[var(--color-foreground)]">
                  {feature.title}
                </h3>
                <p class="mt-1.5 text-[0.8125rem] leading-6 text-[var(--gray-t1)]">
                  {feature.description}
                </p>
              </div>
            )}
          </For>
        </div>
      </section>

      <CodePreview />

      <section class="mt-20 border-t border-[var(--color-border)] pt-16">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div class="max-w-2xl">
            <h2 class="text-[1.5rem] font-bold tracking-[-0.02em] text-[var(--color-foreground)] sm:text-[1.75rem]">
              Ready for real-world apps
            </h2>
            <p class="mt-2 text-[0.9375rem] leading-6 text-[var(--gray-t1)]">
              38 unstyled components and 2 utility providers covering everyday overlays, forms,
              menus, and navigation patterns.
            </p>
          </div>
          <a
            href={withBase('/components/accordion')}
            class="inline-flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-[var(--color-foreground)] underline decoration-[var(--gray-c3)] underline-offset-4 transition-colors hover:decoration-[var(--color-foreground)]"
          >
            <span>Explore all components</span>
            <span class="i-lucide:arrow-right size-4" />
          </a>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <For each={COMPONENT_GROUPS}>
            {(group) => (
              <div class="rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)] p-5">
                <h3 class="text-[0.875rem] font-semibold text-[var(--color-foreground)]">
                  {group.title}
                </h3>
                <div class="mt-3 flex flex-wrap gap-2">
                  <For each={group.items}>
                    {(item) => (
                      <a
                        href={withBase(item.href)}
                        class="rounded-[7px] border border-[var(--color-border)] bg-[var(--color-content)] px-2.5 py-1 text-[0.8125rem] text-[var(--color-foreground)] transition-colors hover:bg-[var(--gray-c1)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-1)"
                      >
                        {item.label}
                      </a>
                    )}
                  </For>
                </div>
              </div>
            )}
          </For>
        </div>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <For each={HANDBOOK_LINKS}>
            {(guide) => (
              <a
                href={withBase(guide.href)}
                class="group rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)] p-4 transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[0.875rem] font-semibold text-[var(--color-foreground)]">
                    {guide.title}
                  </span>
                  <span class="i-lucide:arrow-right size-3.5 text-[var(--gray-t1)] transition-transform group-hover:translate-x-0.5" />
                </div>
                <p class="mt-1.5 text-[0.8125rem] leading-5 text-[var(--gray-t1)]">
                  {guide.description}
                </p>
              </a>
            )}
          </For>
        </div>
      </section>

      <LandingFaq />

      <footer class="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-8 text-[0.8125rem] text-[var(--gray-t1)] sm:flex-row sm:items-center">
        <div>
          <span class="font-semibold text-[var(--color-foreground)]">@subf/ui</span> · MIT Licensed
        </div>
        <div class="flex flex-wrap items-center gap-5">
          <a
            href={withBase('/overview/quick-start')}
            class="transition-colors hover:text-[var(--color-foreground)]"
          >
            Quick Start
          </a>
          <a
            href="https://github.com/subframe7536/ui/releases"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-[var(--color-foreground)]"
          >
            Releases
          </a>
          <a
            href="https://github.com/subframe7536/ui"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-[var(--color-foreground)]"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/@subf/ui"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-[var(--color-foreground)]"
          >
            npm
          </a>
        </div>
      </footer>
    </div>
  )
}
