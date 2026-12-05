import type { JSX } from '@solidjs/web'
import { Show, createSignal } from 'solid-js'

export interface DemoProps {
  preview: JSX.Element
  title?: string
  defaultOpen?: boolean
  children?: JSX.Element
}

export function Demo(props: DemoProps): JSX.Element {
  const [open, setOpen] = createSignal(Boolean(props.defaultOpen))

  return (
    <div class="my-6 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)]">
      <div
        class={[
          'overflow-x-auto overscroll-x-contain rounded-t-[11px] bg-[var(--color-content)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)',
          { 'rounded-b-[11px]': !props.children },
        ]}
      >
        <div class="flex min-h-36 min-w-fit items-center justify-center px-6 py-8 sm:px-8">
          {props.preview}
        </div>
      </div>

      <Show when={props.children}>
        <div class="relative flex h-9 items-end justify-between border-y border-[var(--color-border)] bg-[var(--color-content)] text-[0.8125rem] leading-5 text-[var(--gray-t2)] select-none">
          <div class="flex h-full min-w-0 items-end overflow-x-auto">
            <div class="relative inline-flex h-full items-center border-r border-[var(--color-border)] bg-[var(--gray-s1)] px-3 font-mono text-[0.8125rem] leading-none text-[var(--color-foreground)] after:(content-[''] pointer-events-none absolute -bottom-px inset-x-0 h-px bg-[var(--gray-s1)])">
              {props.title ?? 'index.tsx'}
            </div>
          </div>
        </div>

        <div class="demo-code-container relative flex flex-col rounded-b-[11px] bg-[var(--gray-s1)]">
          <div
            class={
              open()
                ? 'overflow-x-auto overscroll-x-contain rounded-b-[11px] pb-12'
                : 'demo-code-collapsed relative rounded-b-[11px]'
            }
          >
            {props.children}
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open() ? 'true' : 'false'}
            class={
              open()
                ? 'sticky bottom-3 z-2 -mt-10 mb-3 self-center cursor-default appearance-none border-0 bg-transparent p-0 text-[0.8125rem] font-medium leading-none text-[var(--color-foreground)] select-none focus-visible:outline-none'
                : 'absolute inset-0 z-2 flex cursor-default appearance-none items-end justify-center border-0 bg-transparent pb-3 text-[0.8125rem] font-medium leading-none text-[var(--color-foreground)] select-none focus-visible:outline-none'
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
