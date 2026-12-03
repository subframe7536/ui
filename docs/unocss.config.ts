import lucideIcons from '@iconify-json/lucide/icons.json' with { type: 'json' }
import { defineConfig, presetIcons, presetWind4, transformerVariantGroup } from '@subf/unocss'
import type { PresetWind4Theme } from '@subf/unocss'

import { getDocsShikiCss } from './build/shiki.ts'

const shortcuts = {
  'docs-h1':
    'text-3xl sm:text-[2rem] font-semibold tracking-[-0.025em] text-[var(--fg)] leading-tight',
  'docs-h2':
    'text-xl sm:text-[1.375rem] font-semibold tracking-[-0.02em] text-[var(--fg)] mt-12 mb-4 pb-2.5 border-b border-[var(--border)] scroll-mt-20',
  'docs-h3':
    'text-base sm:text-[1.0625rem] font-semibold tracking-[-0.015em] text-[var(--fg)] mt-8 mb-3 scroll-mt-20',
  'docs-h4': 'text-sm font-semibold text-[var(--fg)] mt-6 mb-2 scroll-mt-20',
  'docs-p': 'text-[0.9375rem] leading-7 text-[var(--fg-muted)] mb-4',
  'docs-ul': 'list-disc pl-5 mb-4 space-y-1.5 text-[0.9375rem] leading-7 text-[var(--fg-muted)]',
  'docs-ol': 'list-decimal pl-5 mb-4 space-y-1.5 text-[0.9375rem] leading-7 text-[var(--fg-muted)]',
  'docs-li': 'leading-7',
  'docs-a':
    'text-[var(--fg)] font-medium underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors',
  'docs-blockquote':
    'my-5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--fg-muted)] [&>p]:mb-0',
  'docs-inline-code':
    'rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[0.8125rem] text-[var(--fg)]',
  'docs-strong': 'font-semibold text-[var(--fg)]',
  'docs-hr': 'my-8 border-t border-[var(--border)]',
}

export default defineConfig<PresetWind4Theme>({
  shortcuts,
  safelist: Object.keys(shortcuts),
  presets: [
    presetWind4(),
    presetIcons({
      scale: 1.15,
      collections: {
        lucide: () => lucideIcons,
      },
    }),
  ],
  transformers: [transformerVariantGroup({ separators: [':'] })],
  theme: {
    font: {
      sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"Maple Mono NF CN", "Maple Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
  },
  content: {
    filesystem: [
      'App.tsx',
      'Document.tsx',
      'mdx-components.tsx',
      'src/**/*.{ts,tsx}',
      'routes/**/*.{ts,tsx}',
      'pages/**/*.{md,mdx}',
    ],
    pipeline: {
      include: [/\.(?:ts|tsx|md|mdx)(?:\?|$)/],
    },
  },
  preflights: [
    {
      getCSS: () => getDocsShikiCss(),
    },
    {
      getCSS: () => `
:root {
  --bg: #ffffff;
  --bg-subtle: #f7f7f8;
  --bg-elevated: #ffffff;
  --bg-hover: #f0f0f2;
  --fg: #111113;
  --fg-muted: #55565e;
  --fg-subtle: #787a84;
  --border: #e4e4e7;
  --border-strong: #c8c8cf;
  --accent: #111113;
  --accent-fg: #ffffff;
  --ring: #2563eb;
  --demo-grid: rgba(17, 17, 19, 0.06);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 10px 30px -10px rgba(0, 0, 0, 0.14), 0 4px 12px -4px rgba(0, 0, 0, 0.08);
  color-scheme: light;
}

.dark {
  --bg: #0c0d0f;
  --bg-subtle: #141519;
  --bg-elevated: #181a20;
  --bg-hover: #1e2028;
  --fg: #f4f4f6;
  --fg-muted: #a1a3ad;
  --fg-subtle: #717480;
  --border: #252730;
  --border-strong: #393c49;
  --accent: #f4f4f6;
  --accent-fg: #0c0d0f;
  --ring: #60a5fa;
  --demo-grid: rgba(255, 255, 255, 0.055);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-md: 0 16px 40px -12px rgba(0, 0, 0, 0.65), 0 4px 16px -4px rgba(0, 0, 0, 0.45);
  color-scheme: dark;
}

html {
  background-color: var(--bg);
  color: var(--fg);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--fg);
  margin: 0;
  min-height: 100dvh;
}

.demo-stage-grid {
  background-image: radial-gradient(var(--demo-grid) 1px, transparent 1px);
  background-size: 16px 16px;
}

.shiki {
  color: var(--shiki-light);
  background-color: transparent !important;
  margin: 0;
  padding: 0;
  font-size: 0.8125rem;
  line-height: 1.65;
  overflow-x: auto;
}

.shiki span {
  color: var(--shiki-light);
  font-style: var(--shiki-light-font-style, inherit);
  font-weight: var(--shiki-light-font-weight, inherit);
  text-decoration: var(--shiki-light-text-decoration, inherit);
}

.dark .shiki {
  color: var(--shiki-dark);
  background-color: transparent !important;
}

.dark .shiki span {
  color: var(--shiki-dark);
  font-style: var(--shiki-dark-font-style, inherit);
  font-weight: var(--shiki-dark-font-weight, inherit);
  text-decoration: var(--shiki-dark-text-decoration, inherit);
}

.shiki code {
  display: grid;
  min-width: 100%;
  font-family: "Maple Mono NF CN", "Maple Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.shiki .line:empty {
  min-height: 1.65em;
}
      `,
    },
  ],
})
