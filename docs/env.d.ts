/// <reference types="solid-file-router/client" />

declare module 'virtual:docs-search-index' {
  export interface DocsSearchEntry {
    id: string
    section: string
    title: string
    heading?: string
    breadcrumbs: ReadonlyArray<string>
    description?: string
    url: string
    keywords: string
  }

  export const DOCS_SEARCH_INDEX: Array<DocsSearchEntry>
}
