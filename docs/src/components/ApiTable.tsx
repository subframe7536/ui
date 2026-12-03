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

export function PropsTable(props: { rows: ReadonlyArray<PropRow> }): JSX.Element {
  return (
    <div class="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table class="w-full border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]">
            <th class="px-4 py-2.5 font-medium">Prop</th>
            <th class="px-4 py-2.5 font-medium">Type</th>
            <th class="px-4 py-2.5 font-medium">Default</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--border)]">
          <For each={props.rows}>
            {(row) => (
              <tr class="align-top transition-colors hover:bg-[var(--bg-subtle)]/60">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-1 font-mono text-[0.8125rem] font-medium text-[var(--fg)]">
                    <span>{row.name}</span>
                    <Show when={row.required}>
                      <span class="text-rose-500" title="Required">
                        *
                      </span>
                    </Show>
                  </div>
                  <p class="mt-1 text-[0.8125rem] leading-5 text-[var(--fg-muted)]">
                    {row.description}
                  </p>
                </td>
                <td class="px-4 py-3">
                  <code class="inline-block rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--fg)]">
                    {row.type}
                  </code>
                </td>
                <td class="px-4 py-3 font-mono text-xs text-[var(--fg-muted)]">
                  {row.defaultValue ?? '—'}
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
  return (
    <div class="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table class="w-full border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]">
            <th class="w-56 px-4 py-2.5 font-medium">Data Attribute</th>
            <th class="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--border)]">
          <For each={props.rows}>
            {(row) => (
              <tr class="align-top transition-colors hover:bg-[var(--bg-subtle)]/60">
                <td class="px-4 py-2.5">
                  <code class="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--fg)]">
                    {row.name}
                  </code>
                </td>
                <td class="px-4 py-2.5 text-[0.8125rem] leading-5 text-[var(--fg-muted)]">
                  {row.description}
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  )
}

export function CssVarsTable(props: { rows: ReadonlyArray<AttributeRow> }): JSX.Element {
  return (
    <div class="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table class="w-full border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]">
            <th class="w-56 px-4 py-2.5 font-medium">CSS Variable</th>
            <th class="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[var(--border)]">
          <For each={props.rows}>
            {(row) => (
              <tr class="align-top transition-colors hover:bg-[var(--bg-subtle)]/60">
                <td class="px-4 py-2.5">
                  <code class="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--fg)]">
                    {row.name}
                  </code>
                </td>
                <td class="px-4 py-2.5 text-[0.8125rem] leading-5 text-[var(--fg-muted)]">
                  {row.description}
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  )
}
