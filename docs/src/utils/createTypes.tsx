import type { JSX } from '@solidjs/web'
import { For, Show } from 'solid-js'

import { CssVarsTable, DataAttributesTable, PropsTable } from '../components/ApiTable'
import type { AttributeRow, PropRow } from '../components/ApiTable'

interface ParsedPartDoc {
  name: string
  description: string
  props: Array<PropRow>
  params: Array<PropRow>
  dataAttributes: Array<AttributeRow>
  cssVariables: Array<AttributeRow>
}

function unescapeCell(cell: string): string {
  return cell.trim().replaceAll(String.raw`\|`, '|')
}

function stripOuterBackticks(cell: string): string {
  const trimmed = unescapeCell(cell)
  if (trimmed.startsWith('`') && trimmed.endsWith('`') && trimmed.length >= 2) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function splitMarkdownRow(line: string): Array<string> {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  const cells: Array<string> = []
  let current = ''
  for (let i = 0; i < trimmed.length; i += 1) {
    if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
      current += String.raw`\|`
      i += 1
    } else if (trimmed[i] === '|') {
      cells.push(current)
      current = ''
    } else {
      current += trimmed[i]
    }
  }
  cells.push(current)
  return cells
}

function parseTypesMarkdown(markdown: string): Map<string, ParsedPartDoc> {
  const map = new Map<string, ParsedPartDoc>()
  const sections = markdown.split(/^### /m).slice(1)

  for (const rawSection of sections) {
    const lines = rawSection.split(/\r?\n/)
    const name = (lines[0] ?? '').trim()
    if (!name) {
      continue
    }

    const doc: ParsedPartDoc = {
      name,
      description: '',
      props: [],
      params: [],
      dataAttributes: [],
      cssVariables: [],
    }

    const descLines: Array<string> = []
    let mode: 'desc' | 'props' | 'params' | 'data' | 'css' = 'desc'

    for (let i = 1; i < lines.length; i += 1) {
      const line = lines[i] ?? ''
      const trimmed = line.trim()

      if (/^\*\*.+Props:\*\*$/.test(trimmed)) {
        mode = 'props'
        continue
      }
      if (/^\*\*.+Parameters:\*\*$/.test(trimmed)) {
        mode = 'params'
        continue
      }
      if (/^\*\*.+Data Attributes:\*\*$/.test(trimmed)) {
        mode = 'data'
        continue
      }
      if (/^\*\*.+CSS Variables:\*\*$/.test(trimmed)) {
        mode = 'css'
        continue
      }

      if (mode === 'desc') {
        if (trimmed && !trimmed.startsWith('[//]:')) {
          descLines.push(trimmed)
        }
        continue
      }

      if (!trimmed.startsWith('|')) {
        continue
      }

      const cells = splitMarkdownRow(trimmed)
      if (cells.length < 2) {
        continue
      }
      // Skip header & separator rows
      const first = cells[0]?.trim() ?? ''
      if (
        first === 'Prop' ||
        first === 'Parameter' ||
        first === 'Attribute' ||
        first === 'Variable' ||
        /^:?-{2,}:?$/.test(first)
      ) {
        continue
      }

      if (mode === 'props' || mode === 'params') {
        const rawName = unescapeCell(cells[0] ?? '')
        const required = rawName.endsWith('*')
        const cleanName = required ? rawName.slice(0, -1) : rawName
        const typeStr = stripOuterBackticks(cells[1] ?? '')
        const rawDefault = stripOuterBackticks(cells[2] ?? '-')
        const rawDesc = unescapeCell(cells[3] ?? '')
        const row: PropRow = {
          name: cleanName,
          type: typeStr,
          defaultValue: rawDefault === '-' ? undefined : rawDefault,
          required,
          description: rawDesc === '-' ? '' : rawDesc,
        }
        if (mode === 'props') {
          doc.props.push(row)
        } else {
          doc.params.push(row)
        }
      } else if (mode === 'data' || mode === 'css') {
        const attrName = unescapeCell(cells[0] ?? '')
        const desc = unescapeCell(cells.length >= 3 ? (cells[2] ?? '') : (cells[1] ?? ''))
        const row: AttributeRow = {
          name: attrName,
          description: desc === '-' ? '' : desc,
        }
        if (mode === 'data') {
          doc.dataAttributes.push(row)
        } else {
          doc.cssVariables.push(row)
        }
      }
    }

    doc.description = descLines.join(' ')
    map.set(name, doc)
  }

  return map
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

function ReferenceSection(props: { doc?: ParsedPartDoc }): JSX.Element {
  return (
    <Show when={props.doc}>
      {(doc) => (
        <div class="mb-8">
          <Show when={doc().description}>
            <p class="docs-p">
              <InlineCodeText text={doc().description} />
            </p>
          </Show>
          <Show when={doc().params.length > 0}>
            <PropsTable rows={doc().params} nameLabel="Parameter" partName={doc().name} />
          </Show>
          <Show when={doc().props.length > 0}>
            <PropsTable rows={doc().props} partName={doc().name} />
          </Show>
          <Show when={doc().dataAttributes.length > 0}>
            <DataAttributesTable rows={doc().dataAttributes} />
          </Show>
          <Show when={doc().cssVariables.length > 0}>
            <CssVarsTable rows={doc().cssVariables} />
          </Show>
        </div>
      )}
    </Show>
  )
}

/**
 * Creates a SolidJS reference table component from an auto-generated `types.md` file
 * for a single-component module (e.g. `Button`, `Separator`, `CSPProvider`).
 */
export function createTypes(markdown: string, partName: string): () => JSX.Element {
  const parsed = parseTypesMarkdown(markdown)
  const doc = parsed.get(partName)
  return () => <ReferenceSection doc={doc} />
}

/**
 * Creates a map of SolidJS reference table components from an auto-generated `types.md` file
 * for a multi-part compound module (e.g. `Accordion`, `Dialog`, `Select`).
 */
export function createMultipleTypes<const T extends ReadonlyArray<string>>(
  markdown: string,
  partNames: T,
): Record<T[number], () => JSX.Element> {
  const parsed = parseTypesMarkdown(markdown)
  const result = {} as Record<T[number], () => JSX.Element>
  for (const name of partNames) {
    const doc = parsed.get(name)
    result[name as T[number]] = () => <ReferenceSection doc={doc} />
  }
  return result
}
