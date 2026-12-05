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

const KNOWN_PARTS_RE =
  /\b([A-Z][a-zA-Z0-9]*?)(ToggleIndicator|SubmenuTrigger|SubmenuRoot|RadioItemIndicator|RadioItem|RadioGroup|CheckboxItemIndicator|CheckboxItem|ScrubAreaCursor|ScrubArea|IndentBackground|SwipeArea|GroupLabel|LinkItem|ChipRemove|Positioner|Indicator|Backdrop|Viewport|Description|Collection|Increment|Decrement|Provider|Trigger|Control|Separator|Content|Action|Portal|Header|Footer|Popup|Panel|Close|Title|Track|Thumb|Value|Input|Arrow|Group|Label|Empty|Clear|Chips|Status|Indent|Handle|Root|Item|List|Icon|Link|Tab|Row|Chip)?(State|Actions|ChangeEventDetails|ChangeEventReason)\b/g

function normalizeTypeNames(type: string): string {
  return type.replaceAll(
    KNOWN_PARTS_RE,
    (_full, mod: string, part: string | undefined, suffix: string) =>
      part ? `${mod}.${part}.${suffix}` : `${mod}.${suffix}`,
  )
}

function splitTopLevelUnion(type: string): Array<string> {
  const parts: Array<string> = []
  let depthParen = 0
  let depthAngle = 0
  let depthBrace = 0
  let depthBracket = 0
  let inQuote: string | null = null
  let current = ''

  for (let i = 0; i < type.length; i += 1) {
    const ch = type[i] ?? ''
    if (inQuote) {
      current += ch
      if (ch === inQuote && type[i - 1] !== '\\') {
        inQuote = null
      }
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inQuote = ch
      current += ch
      continue
    }
    if (ch === '(') {
      depthParen += 1
    } else if (ch === ')') {
      depthParen = Math.max(0, depthParen - 1)
    } else if (ch === '<') {
      depthAngle += 1
    } else if (ch === '>') {
      if (type[i - 1] !== '=') {
        depthAngle = Math.max(0, depthAngle - 1)
      }
    } else if (ch === '{') {
      depthBrace += 1
    } else if (ch === '}') {
      depthBrace = Math.max(0, depthBrace - 1)
    } else if (ch === '[') {
      depthBracket += 1
    } else if (ch === ']') {
      depthBracket = Math.max(0, depthBracket - 1)
    }

    if (
      ch === '|' &&
      depthParen === 0 &&
      depthAngle === 0 &&
      depthBrace === 0 &&
      depthBracket === 0
    ) {
      const trimmed = current.trim()
      if (trimmed) {
        parts.push(trimmed)
      }
      current = ''
      continue
    }
    current += ch
  }

  const tail = current.trim()
  if (tail) {
    parts.push(tail)
  }
  return parts
}

function isFunctionBranch(branch: string): boolean {
  const unwrapped =
    branch.startsWith('(') && branch.endsWith(')') ? branch.slice(1, -1).trim() : branch
  return unwrapped.includes('=>')
}

function toShortType(rawType: string): string {
  const normalized = normalizeTypeNames(rawType.trim())
  if (/^ComponentRenderProp\b/.test(normalized)) {
    return 'JSX.Element | function'
  }
  const branches = splitTopLevelUnion(normalized)
  const nonUndefined = branches.filter((b) => b !== 'undefined')
  const effective = nonUndefined.length > 0 ? nonUndefined : branches

  const summarized: Array<string> = []
  for (const branch of effective) {
    const next = isFunctionBranch(branch) ? 'function' : branch
    if (!summarized.includes(next)) {
      summarized.push(next)
    }
  }
  return summarized.join(' | ')
}

function toDetailedType(rawType: string): string {
  const normalized = normalizeTypeNames(rawType.trim())
  const branches = splitTopLevelUnion(normalized)
  if (branches.length >= 2 && normalized.length > 48) {
    return branches.map((b) => `| ${b}`).join('\n')
  }
  return normalized
}

interface TypeToken {
  text: string
  color?: string
}

const TOKEN_RE =
  /('(?:\\.|[^'])*'|"(?:\\.|[^"])*"|=>|[|&?]|(?:\b[a-zA-Z_$][\w$]*\b(?=\s*\??:))|\b(?:undefined|null)\b|\b(?:function|readonly|keyof|typeof|extends|infer)\b|\b[A-Za-z_$][\w$]*\b|\b\d+(?:\.\d+)?\b|[^\s])/g

function tokenizeType(code: string): Array<TypeToken> {
  const tokens: Array<TypeToken> = []
  let lastIndex = 0

  for (const match of code.matchAll(TOKEN_RE)) {
    const idx = match.index ?? 0
    if (idx > lastIndex) {
      tokens.push({ text: code.slice(lastIndex, idx) })
    }
    const text = match[0]
    let color: string | undefined

    if (text.startsWith("'") || text.startsWith('"')) {
      color = 'var(--color-navy)'
    } else if (
      text === '|' ||
      text === '=>' ||
      text === '&' ||
      text === '?' ||
      text === 'function' ||
      text === 'readonly' ||
      text === 'keyof' ||
      text === 'typeof' ||
      text === 'extends' ||
      text === 'infer'
    ) {
      color = 'var(--color-red)'
    } else if (text === 'undefined' || text === 'null') {
      color = 'var(--gray-t1)'
    } else if (/^\d/.test(text)) {
      color = 'var(--color-blue)'
    } else if (/^[a-zA-Z_$]/.test(text)) {
      // Parameter names immediately before `:` (e.g. `state:`)
      const after = code.slice(idx + text.length)
      if (/^\s*\??:/.test(after)) {
        color = 'var(--color-red)'
      } else {
        color = 'var(--color-blue)'
      }
    } else {
      color = 'var(--color-foreground)'
    }

    tokens.push({ text, color })
    lastIndex = idx + text.length
  }

  if (lastIndex < code.length) {
    tokens.push({ text: code.slice(lastIndex) })
  }

  return tokens
}

function HighlightedType(props: { code: string; multiline?: boolean }): JSX.Element {
  const tokens = () => tokenizeType(props.code)
  return (
    <code
      class={
        props.multiline
          ? 'block whitespace-pre font-mono text-[0.8125rem] leading-5'
          : 'font-mono text-[0.8125rem] leading-5'
      }
    >
      <For each={tokens()}>
        {(tok) => (
          <Show when={tok.color} fallback={tok.text}>
            <span style={{ color: tok.color }}>{tok.text}</span>
          </Show>
        )}
      </For>
    </code>
  )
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
  partName?: string
}): JSX.Element {
  const nameLabel = () => props.nameLabel ?? 'Prop'
  const getAnchorId = (propName: string) =>
    props.partName ? `${props.partName.replaceAll('.', '')}-${propName}` : propName

  return (
    <div class="my-5 flex flex-col overflow-hidden rounded-[12px] border border-[var(--color-border)] text-[0.875rem] leading-5 text-[var(--gray-t1)]">
      <div class="grid grid-cols-[1fr_2.5rem] border-b border-[var(--color-border)] bg-[var(--gray-s2)] text-[var(--color-foreground)] sm:grid-cols-[14rem_1fr_2.5rem] md:grid-cols-[5fr_7fr_4.5fr_2.5rem]">
        <div class="flex min-h-10 items-center px-3 py-2 font-normal">{nameLabel()}</div>
        <div class="hidden min-h-10 items-center px-3 py-2 font-normal sm:flex">Type</div>
        <div class="hidden min-h-10 items-center px-3 py-2 font-normal md:flex">Default</div>
        <div class="hidden min-h-10 items-center sm:flex" aria-hidden="true" />
      </div>

      <For each={props.rows}>
        {(row) => {
          const anchorId = () => getAnchorId(row.name)
          const shortType = () => toShortType(row.type)
          const detailedType = () => toDetailedType(row.type)

          return (
            <details class="ref-accordion-item border-b border-[var(--color-border)] last:border-b-0">
              <summary
                id={anchorId()}
                class="grid min-h-10 w-full scroll-mt-[calc(var(--header-height)+1rem)] cursor-default grid-cols-[1fr_2.5rem] items-center bg-[var(--color-content)] text-left hover:bg-[var(--color-trigger-hover)] focus-visible:(relative z-1 outline-2 outline-[var(--gray-t2)] -outline-offset-2) sm:grid-cols-[14rem_1fr_2.5rem] md:grid-cols-[5fr_7fr_4.5fr_2.5rem]"
              >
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
                  <HighlightedType code={shortType()} />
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
                    <HighlightedType code={row.defaultValue ?? ''} />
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

              <div class="ref-accordion-panel overflow-hidden">
                <dl class="m-0 flex flex-col gap-3 p-3 text-[0.875rem] leading-5 text-[var(--gray-t1)] sm:(grid grid-cols-[14rem_1fr] gap-0 p-0) md:grid-cols-[5fr_11.5fr_2.5rem]">
                  <div class="sm:contents">
                    <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                      Name
                    </dt>
                    <dd class="m-0 text-[var(--color-foreground)] sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                      <a href={`#${anchorId()}`} class="docs-a">
                        <code class="font-mono text-[0.8125rem] leading-5 text-[var(--color-blue)]">
                          {row.name}
                        </code>
                      </a>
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
                      <div class="max-w-full overflow-x-auto overscroll-x-contain rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)] px-3 py-2">
                        <HighlightedType code={detailedType()} multiline />
                      </div>
                    </dd>
                  </div>

                  <Show when={!row.required && row.defaultValue !== undefined}>
                    <div class="border-t border-[var(--color-border)] pt-3 sm:(contents border-0 pt-0)">
                      <dt class="mb-1 flex items-start font-bold text-[var(--color-foreground)] sm:(mb-0 min-h-10 px-3 py-2.5 font-normal text-[var(--gray-t1)])">
                        Default
                      </dt>
                      <dd class="m-0 sm:(min-h-10 px-3 py-2.5) md:col-span-2">
                        <HighlightedType code={row.defaultValue ?? ''} />
                      </dd>
                    </div>
                  </Show>
                </dl>
              </div>
            </details>
          )
        }}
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
