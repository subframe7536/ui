import type { JSX } from '@solidjs/web'
import { defineRoute } from 'solid-file-router'

import { DocsLayout } from '../src/components/DocsLayout'

export const route = defineRoute({
  metadata: {
    title: '@subf/ui — Unstyled SolidJS 2.0 UI Primitives',
    description:
      'Unstyled, accessible SolidJS 2.0 UI components aligned with Base UI semantics, built for fine-grained reactivity.',
  },
})

export default function AppLayout(props: { children?: JSX.Element }): JSX.Element {
  return <DocsLayout>{props.children}</DocsLayout>
}
