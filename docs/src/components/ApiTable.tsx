import type { JSX } from '@solidjs/web'
import { For, Show } from 'solid-js'

export interface PropRow {
  name: string
  type: string
  defaultValue?: string
  required?: boolean
  description: string
}

export interface AttributeRow {
  name: string
  description: string
}

function InlineCodeText(props: { text: string }): JSX.Element {
  const segments = () => props.text.split(/(`[^`]+`)/g)
  return (
    <>
      <For each={segments()}>
        {(seg) => (
          <Show when={seg.startsWith('`') && seg.endsWith('`') && seg.length >= 2} fallback={seg}>
            <code class="docs-inline-code">{seg.slice(1, -1)}</code>
          </Show>
        )}
      </For>
    </>
  )
}

export function PropsTable(props: {
  rows: ReadonlyArray<PropRow>
  nameLabel?: string
}): JSX.Element {
  const nameLabel = () => props.nameLabel ?? 'Prop'

  return (
    <div class="my-5 flex flex-col rounded-[12px] border border-[var(--color-border)] text-[0.875rem] leading-5 text-[var(--gray-t1)]">
      <div class="grid grid-cols-[1fr_2.5rem] rounded-t-[11px] border-b border-[var(--color-border)] bg-[var(--gray-s2)] text-[var(--color-foreground)] sm:grid-cols-[14rem_1fr_2.5rem] md:grid-cols-[5fr_7fr_4.5fr_2.5rem]">
        <div class="flex min-h-10 items-center px-3 py-2 font-normal">{nameLabel()}</div>
        <div class="hidden min-h-10 items-center px-3 py-2 font-normal sm:flex">Type</div>
        <div class="hidden min-h-10 items-center px-3 py-2 font-normal md:flex">Default</div>
        <div class="hidden min-h-10 items-center sm:flex" aria-hidden="true" />
      </div>

      <For each={props.rows}>
        {(row) => (
          <details class="ref-accordion-item group border-b border-[var(--color-border)] last:border-b-0">
            <summary class="grid min-h-10 w-full cursor-default grid-cols-[1fr_2.5rem] items-center bg-[var(--color-content)] text-left hover:bg-[var(--color-trigger-hover)] focus-visible:(relative z-1 outline-2 outline-[var(--gray-t2)] -outline-offset-2) group-last:not-group-open:rounded-b-[11px] sm:grid-cols-[14rem_1fr_2.5rem] md:grid-cols-[5fr_7fr_4.5fr_2.5rem]">
              <div class="min-w-0 overflow-x-auto px-3 py-2 whitespace-nowrap [scrollbar-width:none]">
                <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-navy)]">
                  {row.name}
                  <Show when={row.required}>
                    <sup class="relative -top-[0.3em] text-[var(--poppy-t1)]" title="Required">
                      *
                    </sup>
                  </Show>
                </code>
              </div>

              <div class="hidden min-w-0 overflow-x-auto px-3 py-2 whitespace-nowrap [scrollbar-width:none] sm:flex sm:items-center">
                <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-blue)]">
                  {row.type}
                </code>
              </div>

              <div class="hidden min-w-0 overflow-x-auto px-3 py-2 whitespace-nowrap [scrollbar-width:none] md:flex md:items-center">
                <Show
                  when={!row.required && row.defaultValue !== undefined}
                  fallback={
                    <code class="font-mono text-[0.8125rem] leading-5 text-[var(--gray-t1)]">
                      —
                    </code>
                  }
                >
                  <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-foreground)]">
                    {row.defaultValue}
                  </code>
                </Show>
              </div>

              <div class="flex items-center justify-center text-[var(--gray-t1)]">
                <svg
                  class="ref-accordion-chevron size-3 shrink-0 translate-y-px transition-transform duration-150"
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M1 3.5L5 7.5L9 3.5" stroke="currentColor" stroke-width="1.25" />
                </svg>
              </div>
            </summary>

            <div class="ref-accordion-panel overflow-hidden group-last:rounded-b-[11px]">
              <dl class="m-0 flex flex-col gap-3 p-3 text-[0.875rem] leading-5 text-[var(--gray-t1)] sm:(grid grid-cols-[14rem_1fr] gap-0 p-0) md:grid-cols-[5fr_11.5fr_2.5rem]">
                <div class="sm:contents">
                  <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                    Name
                  </dt>
                  <dd class="m-0 text-[var(--color-foreground)] sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                    <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-blue)]">
                      {row.name}
                    </code>
                  </dd>
                </div>

                <Show when={row.description}>
                  <div class="border-t border-[var(--color-border)] pt-3 sm:(contents border-0 pt-0)">
                    <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                      Description
                    </dt>
                    <dd class="m-0 text-[var(--color-foreground)] [text-wrap:pretty] sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                      <InlineCodeText text={row.description} />
                    </dd>
                  </div>
                </Show>

                <div class="border-t border-[var(--color-border)] pt-3 sm:(contents border-0 pt-0)">
                  <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                    Type
                  </dt>
                  <dd class="m-0 min-w-0 sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                    <code class="font-mono text-[0.8125rem] leading-5 break-words text-[var(--color-blue)]">
                      {row.type}
                    </code>
                  </dd>
                </div>

                <Show when={!row.required && row.defaultValue !== undefined}>
                  <div class="border-t border-[var(--color-border)] pt-3 sm:(contents border-0 pt-0)">
                    <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                      Default
                    </dt>
                    <dd class="m-0 sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                      <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-foreground)]">
                        {row.defaultValue}
                      </code>
                    </dd>
                  </div>
                </Show>
              </dl>
            </div>
          </details>
        )}
      </For>
    </div>
  )
}

function KeyValueReferenceTable(props: {
  label: string
  rows: ReadonlyArray<AttributeRow>
}): JSX.Element {
  return (
    <div class="my-5 overflow-x-auto rounded-[12px] border border-[var(--color-border)]">
      <table class="w-full border-separate border-spacing-0 text-left text-[0.875rem] leading-5 text-[var(--gray-t1)]">
        <thead>
          <tr class="bg-[var(--gray-s2)] text-[var(--color-foreground)]">
            <th class="w-56 border-b border-[var(--color-border)] px-3 py-2.5 font-normal md:w-[30%]">
              {props.label}
            </th>
            <th class="border-b border-[var(--color-border)] px-3 py-2.5 font-normal">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          <For each={props.rows}>
            {(row) => (
              <tr class="align-top">
                <td class="border-b border-[var(--color-border)] px-3 py-2.5 whitespace-nowrap [tr:last-child>&]:border-b-0">
                  <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-navy)]">
                    {row.name}
                  </code>
                </td>
                <td class="border-b border-[var(--color-border)] px-3 py-2.5 text-[var(--gray-t1)] [text-wrap:pretty] [tr:last-child>&]:border-b-0">
                  <InlineCodeText text={row.description} />
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  )
}

export function DataAttributesTable(props: { rows: ReadonlyArray<AttributeRow> }): JSX.Element {
  return <KeyValueReferenceTable label="Attribute" rows={props.rows} />
}

export function CssVarsTable(props: { rows: ReadonlyArray<AttributeRow> }): JSX.Element {
  return <KeyValueReferenceTable label="Variable" rows={props.rows} />
}
