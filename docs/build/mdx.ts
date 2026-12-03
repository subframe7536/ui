import { defineMdastPlugin } from 'satteri'
import type { MdxJsxAttributeUnion } from 'satteri'
import type { MdxOptions } from 'solid-file-router/plugin'

import { highlightCode } from './shiki.ts'

export interface DocHeading {
  depth: number
  text: string
  slug: string
}

const SITE_NAME = '@subf/ui'

function createCodeHighlightPlugin() {
  return defineMdastPlugin({
    name: 'subf-ui-docs-code',
    async code(node) {
      const result = await highlightCode(node.value, node.lang ?? '', node.meta ?? undefined)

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
    mdastPlugins: [createCodeHighlightPlugin()],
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
