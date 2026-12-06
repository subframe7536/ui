import { useIsRouting, useLocation } from '@solidjs/router'
import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'
import {
  For,
  Show,
  children,
  createEffect,
  createMemo,
  createSignal,
  isPending,
  latest,
} from 'solid-js'

import { stripBase, withBase } from '../base'
import { useTheme } from '../hooks/use-theme'
import { DOCS_NAV } from '../nav'

import { SearchDialog } from './SearchDialog'

function SidebarNav(props: { onNavigate?: () => void }): JSX.Element {
  const location = useLocation()
  const isCurrent = (href: string) =>
    stripBase(latest(() => location.pathname)).replace(/\/+$/, '') === href

  return (
    <nav aria-label="Documentation" class="text-[0.875rem] leading-[1.375rem]">
      <For each={DOCS_NAV}>
        {(section, index) => (
          <div class={index() > 0 ? 'mt-4' : ''}>
            <div class="inline-flex py-[0.1875rem] font-normal text-[var(--gray-t1)]">
              {section.title}
            </div>
            <ul>
              <For each={section.items}>
                {(item) => (
                  <li class="flex">
                    <a
                      href={withBase(item.href)}
                      onClick={() => props.onNavigate?.()}
                      data-active={isCurrent(item.href) ? '' : undefined}
                      class={
                        isCurrent(item.href)
                          ? '-ml-2 block grow rounded-[6px] bg-[var(--gray-s2)] px-2 py-[0.1875rem] font-normal text-[var(--color-foreground)] outline-1 outline-[var(--gray-c2)] -outline-offset-1 select-none focus-visible:(z-1 outline-2 outline-[var(--gray-t2)] -outline-offset-2)'
                          : '-ml-2 block grow rounded-[6px] border-y border-transparent px-2 py-[calc(0.1875rem-1px)] font-normal text-[var(--color-foreground)] select-none hover:(underline decoration-1 underline-offset-2 decoration-[var(--gray-t2)]) focus-visible:(z-1 outline-2 outline-[var(--gray-t2)] -outline-offset-2)'
                      }
                    >
                      <span>{item.title}</span>
                      <Show when={item.badge}>
                        <span class="ml-1 inline-block -translate-y-0.5 px-0.5 align-middle text-[0.625rem] font-bold uppercase tracking-[0.035em] text-[var(--poppy-t1)] select-none">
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
  const isRouting = useIsRouting()
  const resolvedChildren = children(() => props.children)
  const isChildrenPending = createMemo(() => isPending(resolvedChildren))
  const isNavigating = createMemo(() => {
    const routing = isRouting()
    const pending = isChildrenPending()
    return routing || pending
  })

  const [searchOpen, setSearchOpen] = createSignal(false)

  function handleSearchKeyDown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      setSearchOpen((prev) => !prev)
    }
  }

  createEffect(
    () => true,
    () => {
      if (typeof window === 'undefined') {
        return
      }
      window.addEventListener('keydown', handleSearchKeyDown, true)
      return () => window.removeEventListener('keydown', handleSearchKeyDown, true)
    },
  )

  return (
    <div class="relative z-0 flex min-h-dvh flex-col bg-[var(--color-content)] text-[var(--color-foreground)]">
      <header class="fixed inset-x-0 top-0 z-30 h-[var(--header-height)] bg-[var(--color-content)] xl:bg-transparent xl:pointer-events-none">
        <div class="mx-auto flex h-full max-w-[var(--breakpoint-max-layout-width)] items-center justify-between px-6 sm:px-10 md:px-12">
          <div class="flex items-center gap-6 xl:pointer-events-auto">
            <a
              href={withBase('/')}
              class="flex items-center gap-2 rounded-[6px] text-[0.9375rem] font-bold tracking-[-0.015em] text-[var(--color-foreground)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-4)"
            >
              <span class="grid size-5 grid-cols-2 gap-0.5 rounded-[4px] bg-[var(--color-foreground)] p-[3px]">
                <span class="rounded-[1px] bg-[var(--color-content)]" />
                <span class="rounded-[1px] bg-[var(--color-content)] opacity-35" />
                <span class="rounded-[1px] bg-[var(--color-content)] opacity-35" />
                <span class="rounded-[1px] bg-[var(--color-content)]" />
              </span>
              <span>@subf/ui</span>
            </a>

            <Show when={isLanding()}>
              <nav aria-label="Top navigation" class="hidden items-center gap-1 md:flex">
                <a href={withBase('/overview/quick-start')} class="docs-ghost-btn">
                  Overview
                </a>
                <a href={withBase('/handbook/styling')} class="docs-ghost-btn">
                  Handbook
                </a>
                <a href={withBase('/components/dialog')} class="docs-ghost-btn">
                  Components
                </a>
              </nav>
            </Show>
          </div>

          <div
            class={[
              'flex items-center gap-1 xl:pointer-events-auto',
              isLanding()
                ? 'xl:gap-2'
                : 'xl:w-[var(--sidebar-width)] xl:shrink-0 xl:justify-between xl:pl-8',
            ]}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              class="hidden items-baseline gap-1.5 rounded-[6px] px-2 py-1 text-[0.9375rem] leading-[1.375rem] text-[var(--color-foreground)] transition-colors hover:underline hover:decoration-[var(--gray-p1)] hover:decoration-1 hover:underline-offset-2 focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2) xl:inline-flex"
            >
              <span>Search</span>
              <span class="text-[var(--gray-t1)]">
                (<span class="docs-shortcut-mac">⌘k</span>
                <span class="docs-shortcut-other">Ctrl+k</span>)
              </span>
            </button>

            <div class="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search documentation"
                class="docs-ghost-icon-btn xl:hidden"
              >
                <span class="i-lucide:search size-4" />
              </button>

              <a
                href="https://github.com/subframe7536/ui"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                class="docs-ghost-icon-btn"
              >
                <span class="i-lucide:github size-4" />
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                class="docs-ghost-icon-btn"
              >
                <span class={theme() === 'dark' ? 'i-lucide:sun size-4' : 'i-lucide:moon size-4'} />
              </button>

              <Dialog.Root open={mobileOpen()} onOpenChange={(next) => setMobileOpen(next)}>
                <Dialog.Trigger
                  aria-label="Open navigation menu"
                  class="docs-ghost-icon-btn lg:hidden"
                >
                  <span class="i-lucide:menu size-4" />
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
                  <Dialog.Viewport class="fixed inset-0 z-50 flex justify-start">
                    <Dialog.Popup class="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--color-border)] bg-[var(--color-content)] px-6 py-4 shadow-[var(--shadow-4)] transition-transform duration-200 data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full">
                      <div class="mb-4 flex items-center justify-between">
                        <Dialog.Title class="text-[0.875rem] font-bold text-[var(--color-foreground)]">
                          Navigation
                        </Dialog.Title>
                        <Dialog.Close
                          aria-label="Close navigation menu"
                          class="docs-ghost-icon-btn"
                        >
                          <span class="i-lucide:x size-4" />
                        </Dialog.Close>
                      </div>
                      <div class="docs-scroll flex-1 overflow-y-auto pl-2 pr-2 pb-8">
                        <SidebarNav onNavigate={() => setMobileOpen(false)} />
                      </div>
                    </Dialog.Popup>
                  </Dialog.Viewport>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen()} onOpenChange={setSearchOpen} />

      <Show
        when={!isLanding()}
        fallback={
          <main
            aria-busy={isNavigating() ? 'true' : undefined}
            class={[
              'flex-1 pt-[var(--header-height)] transition-opacity duration-150',
              { 'opacity-60': isNavigating() },
            ]}
          >
            {resolvedChildren()}
          </main>
        }
      >
        <div class="mx-auto flex w-full max-w-[var(--breakpoint-max-layout-width)] flex-1 pt-[var(--header-height)] lg:px-12">
          <aside class="hidden w-[var(--sidebar-width)] shrink-0 lg:block">
            <div class="docs-scroll fixed top-[var(--header-height)] h-[calc(100dvh-var(--header-height))] w-[calc(var(--sidebar-width)-2.5rem)] overflow-y-auto pb-10 pl-2 pr-4">
              <SidebarNav />
            </div>
          </aside>

          <main
            aria-busy={isNavigating() ? 'true' : undefined}
            class={[
              'min-w-0 flex-1 transition-opacity duration-150',
              { 'opacity-60': isNavigating() },
            ]}
          >
            {resolvedChildren()}
          </main>
        </div>
      </Show>
    </div>
  )
}
