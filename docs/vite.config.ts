import solid from '@solidjs/vite-plugin'
import uno from '@subf/unocss/vite'
import path from 'pathe'
import { fileRouter } from 'solid-file-router/plugin'
import { defineConfig } from 'vite'

import { createDocsMdxOptions } from './build/mdx.ts'
import unocfg from './unocss.config.ts'

const docsRoot = import.meta.dirname
const projectRoot = path.resolve(docsRoot, '..')
const sourceRoot = path.resolve(projectRoot, 'src')

function normalizeBase(raw?: string): string {
  if (!raw || raw === '/') {
    return '/'
  }
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

export default defineConfig({
  base: normalizeBase(process.env.DOCS_BASE),
  plugins: [
    uno(unocfg),
    solid({
      start: {
        app: 'App.tsx',
        document: 'Document.tsx',
      },
      ssr: true,
      extensions: ['.mdx'],
    }),
    fileRouter({
      pagesDir: [
        {
          dir: 'routes',
          extensions: ['ts', 'tsx'],
        },
        {
          dir: 'pages',
          extensions: ['md', 'mdx'],
        },
      ],
      eager: ['/'],
      mdx: createDocsMdxOptions(),
      output: 'routes.d.ts',
      ssg: { enable: 'build-only', crawlLinks: false },
    }),
  ],
  resolve: {
    alias: [
      { find: '@subf/ui/dialog', replacement: path.resolve(sourceRoot, 'dialog/index.ts') },
      { find: '@subf/ui/select', replacement: path.resolve(sourceRoot, 'select/index.ts') },
      { find: '@subf/ui/types', replacement: path.resolve(sourceRoot, 'types/index.ts') },
      { find: '@subf/ui', replacement: path.resolve(sourceRoot, 'index.ts') },
    ],
    dedupe: ['solid-js', '@solidjs/web', '@solidjs/router'],
  },
})
