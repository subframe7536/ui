import type { JSX } from '@solidjs/web'
import { Show, createSignal, flush, onCleanup } from 'solid-js'

export interface DemoProps {
  preview: JSX.Element
  title?: string
  code?: string
  defaultOpen?: boolean
  children?: JSX.Element
}

const TRANSITION_MS = 260

function getCollapsedHeightPx(): number {
  if (typeof window === 'undefined') {
    return 122
  }
  const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  return (5.7 * 1.25 + 0.5) * rootFontSize
}

export function Demo(props: DemoProps): JSX.Element {
  const [open, setOpen] = createSignal(Boolean(props.defaultOpen))
  const [animating, setAnimating] = createSignal(false)
  const [copied, setCopied] = createSignal(false)

  let viewportRef: HTMLDivElement | undefined
  let cleanupTransition: (() => void) | undefined

  const finishTransition = () => {
    cleanupTransition?.()
    cleanupTransition = undefined
    if (viewportRef) {
      viewportRef.style.height = ''
    }
    setAnimating(false)
  }

  onCleanup(() => {
    cleanupTransition?.()
    cleanupTransition = undefined
  })

  const handleToggle = () => {
    const nextOpen = !open()
    const el = viewportRef

    if (
      !el ||
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      finishTransition()
      setOpen(nextOpen)
      return
    }

    cleanupTransition?.()
    cleanupTransition = undefined

    const startHeight = el.getBoundingClientRect().height
    el.style.height = `${startHeight}px`
    setAnimating(true)
    setOpen(nextOpen)
    flush()

    const targetHeight = nextOpen
      ? el.scrollHeight
      : Math.min(el.scrollHeight, getCollapsedHeightPx())

    if (Math.abs(targetHeight - startHeight) < 1) {
      finishTransition()
      return
    }

    // Commit start height before applying target height so the CSS transition triggers.
    void el.getBoundingClientRect()
    el.style.height = `${targetHeight}px`

    const onEnd = (event: TransitionEvent) => {
      if (event.target === el && event.propertyName === 'height') {
        finishTransition()
      }
    }
    const timer = window.setTimeout(finishTransition, TRANSITION_MS + 60)
    el.addEventListener('transitionend', onEnd)
    cleanupTransition = () => {
      window.clearTimeout(timer)
      el.removeEventListener('transitionend', onEnd)
    }
  }

  const handleCopy = async () => {
    if (!props.code || typeof navigator === 'undefined' || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(props.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures in non-secure contexts.
    }
  }

  return (
    <div class="my-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-content)]">
      <div
        class={[
          'overflow-x-auto overscroll-x-contain rounded-t-xl bg-[var(--color-content)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)',
          { 'rounded-b-xl': !props.children },
        ]}
      >
        <div class="flex min-h-36 min-w-fit items-center justify-center px-6 py-8 sm:px-8">
          {props.preview}
        </div>
      </div>

      <Show when={props.children}>
        <div class="relative flex h-9 items-center justify-between gap-2 border-y border-[var(--color-border)] bg-[var(--color-content)] pr-1 text-sm leading-5 text-[var(--gray-t2)] select-none">
          <div class="flex h-full min-w-0 items-end">
            <div class="relative inline-flex h-full max-w-full items-center border-r border-[var(--color-border)] bg-[var(--gray-s1)] px-3 font-mono text-sm leading-none text-[var(--color-foreground)] after:(content-[''] pointer-events-none absolute -bottom-px inset-x-0 h-px bg-[var(--gray-s1)])">
              <span class="truncate">{props.title ?? 'index.tsx'}</span>
            </div>
          </div>
          <Show when={props.code}>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied() ? 'Copied' : 'Copy code'}
              title={copied() ? 'Copied' : 'Copy'}
              class="docs-ghost-icon-btn shrink-0"
            >
              <span
                class={
                  copied()
                    ? 'i-lucide:check size-3.5 text-[var(--green-t1)]'
                    : 'i-lucide:copy size-3.5'
                }
              />
            </button>
          </Show>
        </div>

        <div class="demo-code-container relative flex flex-col rounded-b-xl bg-[var(--gray-s1)]">
          <div
            ref={(el) => {
              viewportRef = el
            }}
            data-open={open() ? '' : undefined}
            data-animating={animating() ? '' : undefined}
            class={['demo-code-viewport rounded-b-xl', open() ? 'pb-12' : 'demo-code-collapsed']}
          >
            {props.children}
          </div>

          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={open() ? 'true' : 'false'}
            class={
              open()
                ? 'sticky bottom-3 z-2 -mt-10 mb-3 self-center cursor-default appearance-none border-0 bg-transparent p-0 text-sm font-medium leading-none text-[var(--color-foreground)] select-none focus-visible:outline-none'
                : 'absolute inset-0 z-2 flex cursor-default appearance-none items-end justify-center border-0 bg-transparent pb-3 text-sm font-medium leading-none text-[var(--color-foreground)] select-none focus-visible:outline-none'
            }
          >
            <span class="demo-collapse-pill">
              <span>{open() ? 'Hide code' : 'Show code'}</span>
            </span>
          </button>
        </div>
      </Show>
    </div>
  )
}
