import type { JSX } from '@solidjs/web'
import { For, createMemo } from 'solid-js'

import { withBase } from '../base'

type Segment =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'link'; text: string; href: string }

// Inline code (`code`) and links ([text](href)), the only markdown generated API descriptions use.
const TOKEN = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g

function parseInlineMarkdown(source: string): Array<Segment> {
  const segments: Array<Segment> = []
  let lastIndex = 0
  for (const match of source.matchAll(TOKEN)) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', text: source.slice(lastIndex, match.index) })
    }
    if (match[1] !== undefined) {
      segments.push({ kind: 'code', text: match[1] })
    } else {
      segments.push({ kind: 'link', text: match[2]!, href: match[3]! })
    }
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < source.length) {
    segments.push({ kind: 'text', text: source.slice(lastIndex) })
  }
  return segments
}

/**
 * Renders the inline markdown found in generated API descriptions: inline code and links.
 * Site-relative links get the docs base path; external links open in a new tab.
 */
export function InlineMarkdown(props: { text: string }): JSX.Element {
  const segments = createMemo(() => parseInlineMarkdown(props.text))
  return <For each={segments()}>{(segment) => renderSegment(segment)}</For>
}

function renderSegment(segment: Segment): JSX.Element {
  if (segment.kind === 'code') {
    return <code class="docs-inline-code">{segment.text}</code>
  }
  if (segment.kind === 'link') {
    const external = /^https?:\/\//.test(segment.href)
    return (
      <a
        href={external ? segment.href : withBase(segment.href)}
        class="docs-a"
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {segment.text}
      </a>
    )
  }
  return segment.text
}
