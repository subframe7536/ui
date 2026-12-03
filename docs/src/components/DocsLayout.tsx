import { useLocation } from '@solidjs/router'
import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'
import { For, Show, createSignal } from 'solid-js'

import { stripBase, withBase } from '../base'
import { useTheme } from '../hooks/use-theme'
import { DOCS_NAV } from '../nav'

function SidebarNav(props: { onNavigate?: () => void }): JSX.Element {
  const location = useLocation()
  const isCurrent = (href: string) => stripBase(location.pathname).replace(/\/+$/, '') === href

  return (
    <nav aria-label="Documentation" class="space-y-6">
      <For each={DOCS_NAV}>
        {(section) => (
          <div>
            <div class="mb-2 px-2.5 text-xs font-semibold tracking-wide text-[var(--fg)]">
              {section.title}
            </div>
            <ul class="space-y-0.5">
              <For each={section.items}>
                {(item) => (
                  <li>
                    <a
                      href={withBase(item.href)}
                      onClick={() => props.onNavigate?.()}
                      class={
                        isCurrent(item.href)
                          ? 'flex items-center justify-between rounded-lg bg-[var(--bg-hover)] px-2.5 py-1.5 text-sm font-medium text-[var(--fg)]'
                          : 'flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)])'
                      }
                    >
                      <span>{item.title}</span>
                      <Show when={item.badge}>
                        <span class="rounded-full border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fg-subtle)]">
                          {item.badge}
                        </span>
                      </Show>
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </div>
        )}
      </For>
    </nav>
  )
}

export function DocsLayout(props: { children?: JSX.Element }): JSX.Element {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = createSignal(false)

  const isLanding = () => stripBase(location.pathname) === '/'

  return (
    <div class="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--fg)]">
      <header class="sticky top-0 z-30 h-14 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div class="mx-auto flex h-full max-w-[1380px] items-center justify-between px-4 sm:px-6">
          <div class="flex items-center gap-6">
            <a
              href={withBase('/')}
              class="flex items-center gap-2.5 font-semibold tracking-tight text-[var(--fg)]"
            >
              <span class="grid size-6 grid-cols-2 gap-0.5 rounded-md bg-[var(--accent)] p-1">
                <span class="rounded-[1px] bg-[var(--accent-fg)]" />
                <span class="rounded-[1px] bg-[var(--accent-fg)] opacity-35" />
                <span class="rounded-[1px] bg-[var(--accent-fg)] opacity-35" />
                <span class="rounded-[1px] bg-[var(--accent-fg)]" />
              </span>
              <span class="text-[0.9375rem]">@subf/ui</span>
              <span class="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]">
                Solid 2
              </span>
            </a>

            <nav aria-label="Top navigation" class="hidden items-center gap-1 md:flex">
              <a
                href={withBase('/overview/quick-start')}
                class="rounded-md px-3 py-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)])"
              >
                Overview
              </a>
              <a
                href={withBase('/handbook/styling')}
                class="rounded-md px-3 py-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)])"
              >
                Handbook
              </a>
              <a
                href={withBase('/components/dialog')}
                class="rounded-md px-3 py-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)])"
              >
                Components
              </a>
            </nav>
          </div>

          <div class="flex items-center gap-1.5">
            <a
              href="https://github.com/subframe7536/ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              class="inline-flex size-8 items-center justify-center rounded-lg text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)]) focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
            >
              <span class="i-lucide:github size-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              class="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)]) focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
            >
              <span class={theme() === 'dark' ? 'i-lucide:sun size-4' : 'i-lucide:moon size-4'} />
            </button>

            <Dialog.Root open={mobileOpen()} onOpenChange={(next) => setMobileOpen(next)}>
              <Dialog.Trigger
                aria-label="Open navigation menu"
                class="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-subtle)] text-[var(--fg)]) lg:hidden"
              >
                <span class="i-lucide:menu size-4" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
                <Dialog.Viewport class="fixed inset-0 z-50 flex justify-start">
                  <Dialog.Popup class="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--bg)] p-5 shadow-[var(--shadow-md)] transition-transform duration-200 data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full">
                    <div class="mb-5 flex items-center justify-between">
                      <Dialog.Title class="text-sm font-semibold text-[var(--fg)]">
                        Navigation
                      </Dialog.Title>
                      <Dialog.Close
                        aria-label="Close navigation menu"
                        class="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-[var(--fg-muted)] hover:(bg-[var(--bg-subtle)] text-[var(--fg)])"
                      >
                        <span class="i-lucide:x size-4" />
                      </Dialog.Close>
                    </div>
                    <div class="flex-1 overflow-y-auto">
                      <SidebarNav onNavigate={() => setMobileOpen(false)} />
                    </div>
                  </Dialog.Popup>
                </Dialog.Viewport>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>

      <Show when={!isLanding()} fallback={<main class="flex-1">{props.children}</main>}>
        <div class="mx-auto flex w-full max-w-[1380px] flex-1">
          <aside class="hidden w-60 shrink-0 border-r border-[var(--border)] lg:block">
            <div class="sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto px-4 py-8">
              <SidebarNav />
            </div>
          </aside>

          <main class="min-w-0 flex-1">{props.children}</main>
        </div>
      </Show>
    </div>
  )
}
