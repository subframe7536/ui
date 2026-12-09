import { useIsRouting, useLocation } from '@solidjs/router'
import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'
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

import { BrandLogo } from '../../pages'
import { stripBase, withBase } from '../base'
import { useTheme } from '../hooks/use-theme'
import { DOCS_NAV } from '../nav'

import { SearchDialog } from './SearchDialog'

function SidebarNav(props: { onNavigate?: () => void }): JSX.Element {
  const location = useLocation()
  const isCurrent = (href: string) =>
    stripBase(latest(() => location.pathname)).replace(/\/+$/, '') === href

  return (
    <nav aria-label="Documentation" class="text-sm leading-snug">
      <For each={DOCS_NAV}>
        {(section, index) => (
          <div class={index() > 0 ? 'mt-4' : ''}>
            <div class="inline-flex py-1 font-normal text-[var(--gray-t1)]">{section.title}</div>
            <ul>
              <For each={section.items}>
                {(item) => (
                  <li class="flex">
                    <a
                      href={withBase(item.href)}
                      rel={item.external ? 'external' : undefined}
                      onClick={() => props.onNavigate?.()}
                      data-active={!item.external && isCurrent(item.href)}
                      class="-ml-2 block grow rounded-md data-[active]:bg-[var(--gray-c1)] px-2 py-1.5 font-normal text-[var(--color-foreground)] select-none hover:(underline decoration-1 underline-offset-2 decoration-[var(--gray-t2)]) focus-visible:(z-1 outline-2 outline-[var(--gray-t2)] -outline-offset-2)"
                    >
                      <span>{item.title}</span>
                      <Show when={item.badge}>
                        <span class="ml-1 inline-block -translate-y-0.5 px-0.5 align-middle text-xs font-bold uppercase tracking-wider text-[var(--poppy-t1)] select-none">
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

  function handleOpenSearch() {
    setSearchOpen(true)
  }

  createEffect(
    () => true,
    () => {
      if (typeof window === 'undefined') {
        return
      }
      window.addEventListener('keydown', handleSearchKeyDown, true)
      window.addEventListener('docs:open-search', handleOpenSearch)
      return () => {
        window.removeEventListener('keydown', handleSearchKeyDown, true)
        window.removeEventListener('docs:open-search', handleOpenSearch)
      }
    },
  )

  return (
    <div class="relative z-0 flex min-h-dvh flex-col bg-[var(--color-content)] text-[var(--color-foreground)]">
      <Show when={!isLanding()}>
        <header class="fixed inset-x-0 top-0 z-30 h-[var(--header-height)] bg-[var(--color-content)] xl:bg-transparent xl:pointer-events-none">
          <div class="mx-auto flex h-full max-w-[var(--breakpoint-max-layout-width)] items-center justify-between px-6 sm:px-10 md:px-12">
            <div class="flex items-center gap-6 xl:pointer-events-auto">
              <a
                href={withBase('/')}
                class="flex items-center gap-2 rounded-md text-base font-bold tracking-tight text-[var(--color-foreground)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-4)"
              >
                <BrandLogo />
              </a>
            </div>

            <div class="flex items-center gap-1 xl:pointer-events-auto xl:w-[var(--sidebar-width)] xl:shrink-0 xl:justify-between xl:pl-8">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                class="hidden items-baseline gap-1.5 rounded-md px-2 py-1 text-base leading-snug text-[var(--color-foreground)] transition-colors hover:underline hover:decoration-[var(--gray-p1)] hover:decoration-1 hover:underline-offset-2 focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2) xl:inline-flex"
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
                  <span
                    class={theme() === 'dark' ? 'i-lucide:sun size-4' : 'i-lucide:moon size-4'}
                  />
                </button>

                <Drawer.Root
                  swipeDirection="left"
                  open={mobileOpen()}
                  onOpenChange={(next) => setMobileOpen(next)}
                >
                  <Drawer.Trigger
                    aria-label="Open navigation menu"
                    class="docs-ghost-icon-btn lg:hidden"
                  >
                    <span class="i-lucide:menu size-4" />
                  </Drawer.Trigger>
                  <Drawer.Portal>
                    <Drawer.Backdrop class="[--backdrop-opacity:0.25] fixed inset-0 z-40 bg-black backdrop-blur-xs opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*350ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
                    <Drawer.Viewport class="fixed inset-0 z-50 flex items-stretch justify-start">
                      <Drawer.Popup class="[--bleed:3rem] -ml-[var(--bleed)] flex h-full w-[calc(18rem+var(--bleed))] max-w-[calc(100vw-3rem+var(--bleed))] flex-col border-r border-[var(--color-border)] bg-[var(--color-content)] py-4 pl-[calc(1.5rem+var(--bleed))] pr-6 shadow-[var(--shadow-4)] outline-none overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[swiping]:duration-0 data-[starting-style]:[transform:translateX(calc(-100%+var(--bleed)-2px))] data-[ending-style]:[transform:translateX(calc(-100%+var(--bleed)-2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*350ms)]">
                        <Drawer.Content class="flex min-h-0 flex-1 flex-col">
                          <div class="mb-4 flex items-center justify-between">
                            <Drawer.Title class="text-sm font-bold text-[var(--color-foreground)]">
                              Navigation
                            </Drawer.Title>
                            <Drawer.Close
                              aria-label="Close navigation menu"
                              class="docs-ghost-icon-btn"
                            >
                              <span class="i-lucide:x size-4" />
                            </Drawer.Close>
                          </div>
                          <div class="docs-scroll -mx-2 flex-1 overflow-y-auto px-2 pb-8">
                            <SidebarNav onNavigate={() => setMobileOpen(false)} />
                          </div>
                        </Drawer.Content>
                      </Drawer.Popup>
                    </Drawer.Viewport>
                  </Drawer.Portal>
                </Drawer.Root>
              </div>
            </div>
          </div>
        </header>
      </Show>

      <SearchDialog open={searchOpen()} onOpenChange={setSearchOpen} />

      <Show
        when={!isLanding()}
        fallback={
          <main
            aria-busy={isNavigating() ? 'true' : undefined}
            class={['flex-1 transition-opacity duration-150', { 'opacity-60': isNavigating() }]}
          >
            {resolvedChildren()}
          </main>
        }
      >
        <div class="mx-auto flex w-full max-w-[var(--breakpoint-max-layout-width)] flex-1 pt-[var(--header-height)] lg:px-12">
          <aside class="hidden w-[var(--sidebar-width)] shrink-0 lg:block">
            <div class="docs-scroll fixed top-[var(--header-height)] -ml-2 h-[calc(100dvh-var(--header-height))] w-[calc(var(--sidebar-width)-2rem)] overflow-y-auto pb-10 pl-2 pr-4">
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
