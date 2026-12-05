import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineMdastPlugin } from 'satteri'
import type { MdxJsxAttributeUnion, MdxJsxFlowElement, PluginFactoryContext } from 'satteri'
import type { MdxOptions } from 'solid-file-router/plugin'

import { highlightCode } from './shiki.ts'

export interface DocHeading {
  depth: number
  text: string
  slug: string
}

const SITE_NAME = '@subf/ui'

function buildCodeBlockNode(result: {
  html: string
  code: string
  lang: string
  title?: string
}): MdxJsxFlowElement {
  const attributes: Array<MdxJsxAttributeUnion> = [
    {
      type: 'mdxJsxAttribute',
      name: 'html',
      value: {
        type: 'mdxJsxAttributeValueExpression',
        value: JSON.stringify(result.html),
      },
    },
    {
      type: 'mdxJsxAttribute',
      name: 'code',
      value: {
        type: 'mdxJsxAttributeValueExpression',
        value: JSON.stringify(result.code),
      },
    },
    {
      type: 'mdxJsxAttribute',
      name: 'lang',
      value: {
        type: 'mdxJsxAttributeValueExpression',
        value: JSON.stringify(result.lang),
      },
    },
  ]

  if (result.title) {
    attributes.push({
      type: 'mdxJsxAttribute',
      name: 'title',
      value: {
        type: 'mdxJsxAttributeValueExpression',
        value: JSON.stringify(result.title),
      },
    })
  }

  return {
    type: 'mdxJsxFlowElement',
    name: 'CodeBlock',
    attributes,
    children: [],
  }
}

/**
 * Parses static ES imports in MDX source to map imported component names
 * (e.g. `BasicDialogDemo`) to their relative module specifier (`./demos/basic`).
 */
function parseMdxImportMap(source: string): Map<string, string> {
  const map = new Map<string, string>()
  const importRe = /^\s*import\s+(?!type\s)([^;\n]+?)\s+from\s+['"]([^'"]+)['"]/gm

  for (const match of source.matchAll(importRe)) {
    const clause = match[1]?.trim() ?? ''
    const specifier = match[2]?.trim() ?? ''
    if (!clause || !specifier.startsWith('.')) {
      continue
    }

    // Named imports: `{ Foo, Bar as Baz }`
    const namedMatch = clause.match(/\{([^}]+)\}/)
    if (namedMatch?.[1]) {
      for (const part of namedMatch[1].split(',')) {
        const cleaned = part.replace(/^type\s+/, '').trim()
        if (!cleaned) {
          continue
        }
        const aliasMatch = cleaned.match(/^(\w+)\s+as\s+(\w+)$/)
        const localName = aliasMatch ? aliasMatch[2] : cleaned
        if (localName) {
          map.set(localName, specifier)
        }
      }
    }

    // Default import: `Foo` or `Foo, { ... }`
    const defaultPart = clause
      .replace(/\{[^}]*\}/, '')
      .replaceAll(',', '')
      .trim()
    if (defaultPart && /^\w+$/.test(defaultPart)) {
      map.set(defaultPart, specifier)
    }
  }

  return map
}

function resolveDemoFile(mdxDir: string, specifier: string): string | null {
  const base = path.resolve(mdxDir, specifier)
  const candidates = [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    path.join(base, 'index.tsx'),
    path.join(base, 'index.ts'),
  ]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate
    }
  }
  return null
}

function getStringAttr(node: MdxJsxFlowElement, name: string): string | undefined {
  for (const attr of node.attributes) {
    if (attr.type === 'mdxJsxAttribute' && attr.name === name && typeof attr.value === 'string') {
      return attr.value
    }
  }
  return undefined
}

function getPreviewComponentName(node: MdxJsxFlowElement): string | undefined {
  for (const attr of node.attributes) {
    if (
      attr.type === 'mdxJsxAttribute' &&
      attr.name === 'preview' &&
      attr.value &&
      typeof attr.value === 'object' &&
      'value' in attr.value &&
      typeof attr.value.value === 'string'
    ) {
      const m = attr.value.value.match(/<([A-Z]\w*)\b/)
      if (m?.[1]) {
        return m[1]
      }
    }
  }
  return undefined
}

/**
 * Automatically reads and Shiki-highlights the live demo `.tsx` source file for
 * every `<Demo preview={<SomeDemo />} />` in MDX so displayed code never drifts
 * from the actual interactive demo.
 */
function createDemoSourcePlugin(ctx: PluginFactoryContext) {
  if (!ctx.fileURL) {
    return null
  }
  const mdxPath = fileURLToPath(ctx.fileURL)
  const mdxDir = path.dirname(mdxPath)
  const importMap = parseMdxImportMap(ctx.source)

  return defineMdastPlugin({
    name: 'subf-ui-docs-demo-source',
    async mdxJsxFlowElement(node) {
      if (node.name !== 'Demo') {
        return
      }

      const explicitSrc = getStringAttr(node, 'src')
      const previewName = getPreviewComponentName(node)
      const specifier = explicitSrc ?? (previewName ? importMap.get(previewName) : undefined)
      if (!specifier) {
        return
      }

      const resolvedFile = resolveDemoFile(mdxDir, specifier)
      if (!resolvedFile) {
        return
      }

      const rawCode = fs.readFileSync(resolvedFile, 'utf8').trimEnd()
      const ext = path.extname(resolvedFile).slice(1) || 'tsx'
      const title = getStringAttr(node, 'title') ?? path.basename(resolvedFile)
      const highlighted = await highlightCode(rawCode, ext, `title="${title}"`)
      const codeBlock = buildCodeBlockNode(highlighted)

      const nextAttributes = node.attributes.filter(
        (attr) => attr.type !== 'mdxJsxAttribute' || attr.name !== 'src',
      )

      return {
        ...node,
        attributes: nextAttributes,
        children: [codeBlock],
      }
    },
  })
}

function createCodeHighlightPlugin() {
  return defineMdastPlugin({
    name: 'subf-ui-docs-code',
    async code(node) {
      const result = await highlightCode(node.value, node.lang ?? '', node.meta ?? undefined)
      return buildCodeBlockNode(result)
    },
  })
}

export function createDocsMdxOptions(): MdxOptions {
  return {
    components: './mdx-components.tsx',
    features: {
      gfm: true,
      frontmatter: true,
    },
    headings: {
      minDepth: 2,
      maxDepth: 3,
      injectIds: true,
    },
    mdastPlugins: [createDemoSourcePlugin, createCodeHighlightPlugin()],
    extendRoute({ frontmatter }) {
      const title = typeof frontmatter.title === 'string' ? frontmatter.title : SITE_NAME
      const description =
        typeof frontmatter.description === 'string'
          ? frontmatter.description
          : 'Unstyled, accessible SolidJS 2.0 UI primitives aligned with Base UI.'
      return {
        metadata: {
          title: `${title} — ${SITE_NAME}`,
          description,
        },
        info: {
          title,
          description,
          section: typeof frontmatter.section === 'string' ? frontmatter.section : undefined,
        },
      }
    },
    extendLoad({ frontmatter, headings }, ctx) {
      const title = typeof frontmatter.title === 'string' ? frontmatter.title : ''
      const description = typeof frontmatter.description === 'string' ? frontmatter.description : ''
      const section = typeof frontmatter.section === 'string' ? frontmatter.section : ''
      const packagePath = typeof frontmatter.package === 'string' ? frontmatter.package : ''
      const baseUiHref = typeof frontmatter.baseUi === 'string' ? frontmatter.baseUi : ''
      const tocEntries: Array<DocHeading> = (headings ?? []).map((h) => ({
        depth: h.depth,
        text: h.text,
        slug: h.slug,
      }))

      return {
        mdxContent: `<components.DocPage
          routePath={${JSON.stringify(ctx.routePath)}}
          title={${JSON.stringify(title)}}
          description={${JSON.stringify(description)}}
          section={${JSON.stringify(section)}}
          packagePath={${JSON.stringify(packagePath)}}
          baseUiHref={${JSON.stringify(baseUiHref)}}
          headings={${JSON.stringify(tocEntries)}}
        >
          <MDXContent {...props} />
        </components.DocPage>`,
      }
    },
  }
}
