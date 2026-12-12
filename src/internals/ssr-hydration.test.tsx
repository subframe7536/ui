import { execFileSync } from 'node:child_process'

import { hydrate } from '@solidjs/web'
import { createSignal, flush } from 'solid-js'
import { beforeAll, beforeEach, describe, expect, it } from 'vitest'

import {
  InputTextareaFixture,
  OTPFieldFixture,
  PortalFixture,
  ScrollAreaFixture,
} from './ssr-hydration.fixtures'

interface SSRRenderedSnapshots {
  isServer: boolean
  inputTextarea: string
  otpField: string
  scrollAreaNonced: string
  scrollAreaDisabled: string
  portal: string
}

function renderFixturesInNodeSSR(): SSRRenderedSnapshots {
  const script = `
    import { createServer } from 'vite'
    import solid from '@solidjs/vite-plugin'
    const server = await createServer({
      configFile: false,
      logLevel: 'silent',
      plugins: [solid({ solid: { generate: 'ssr', hydratable: true } })],
      ssr: { noExternal: ['@solidjs/web', 'solid-js'] },
    })
    try {
      const web = await server.ssrLoadModule('@solidjs/web')
      const fixtures = await server.ssrLoadModule('/src/internals/ssr-hydration.fixtures.tsx')
      const out = {
        isServer: web.isServer,
        inputTextarea: web.renderToString(() => fixtures.InputTextareaFixture()),
        otpField: web.renderToString(() => fixtures.OTPFieldFixture({})),
        scrollAreaNonced: web.renderToString(() => fixtures.ScrollAreaFixture({ nonce: 'ssr-nonce' })),
        scrollAreaDisabled: web.renderToString(() => fixtures.ScrollAreaFixture({ disableStyleElements: true })),
        portal: web.renderToString(() => fixtures.PortalFixture()),
      }
      process.stdout.write(JSON.stringify(out))
    } finally {
      await server.close()
    }
  `
  const raw = execFileSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: process.cwd(),
    encoding: 'utf8',
  })
  return JSON.parse(raw) as SSRRenderedSnapshots
}

describe('real SSR and client hydration', () => {
  let snapshots!: SSRRenderedSnapshots

  beforeAll(() => {
    snapshots = renderFixturesInNodeSSR()
  }, 30_000)

  beforeEach(() => {
    ;(globalThis as Record<string, unknown>)._$HY = {
      events: [],
      completed: new WeakSet(),
      r: {},
      done: false,
    }
  })

  it('serializes Input and Textarea initial HTML on SSR, preserves pre-hydration edits, and resets properly', () => {
    expect(snapshots.isServer).toBe(true)
    expect(snapshots.inputTextarea).toContain('value="server-input"')
    expect(snapshots.inputTextarea).toContain('value="ctrl-input"')
    expect(snapshots.inputTextarea).toContain('>server-textarea</textarea>')
    expect(snapshots.inputTextarea).toContain('>ctrl-textarea</textarea>')

    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = snapshots.inputTextarea

    const uInput = container.querySelector('[data-testid="u-input"]') as HTMLInputElement
    const cInput = container.querySelector('[data-testid="c-input"]') as HTMLInputElement
    const uTextarea = container.querySelector('[data-testid="u-textarea"]') as HTMLTextAreaElement
    const cTextarea = container.querySelector('[data-testid="c-textarea"]') as HTMLTextAreaElement
    const form = container.querySelector('[data-testid="ssr-form"]') as HTMLFormElement

    // Simulate user typing into uncontrolled fields before hydration runs.
    uInput.value = 'typed-before-hydration'
    uTextarea.value = 'textarea-before-hydration'

    const dispose = hydrate(() => InputTextareaFixture(), container)
    flush()

    // Pre-hydration user edits are preserved; controlled fields remain synced.
    expect(uInput.value).toBe('typed-before-hydration')
    expect(uTextarea.value).toBe('textarea-before-hydration')
    expect(cInput.value).toBe('ctrl-input')
    expect(cTextarea.value).toBe('ctrl-textarea')

    // Native form.reset() restores uncontrolled defaults while preserving controlled values.
    form.reset()
    expect(uInput.value).toBe('server-input')
    expect(uTextarea.value).toBe('server-textarea')
    expect(cInput.value).toBe('ctrl-input')
    expect(cTextarea.value).toBe('ctrl-textarea')

    dispose()
    container.remove()
  })

  it('hydrates OTPField with unique initial ids, values, tab stops, and supports dynamic slot reordering', () => {
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = snapshots.otpField

    const serverInputs = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[data-slot-key]'),
    )
    expect(serverInputs).toHaveLength(3)
    expect(new Set(serverInputs.map((el) => el.id)).size).toBe(3)
    expect(serverInputs.map((el) => el.getAttribute('value'))).toEqual(['4', '5', '6'])
    expect(serverInputs.map((el) => el.getAttribute('tabindex'))).toEqual(['-1', '-1', '0'])

    const [slots, setSlots] = createSignal(['a', 'b', 'c'])
    const dispose = hydrate(() => OTPFieldFixture({ slots }), container)
    flush()

    // Remove and insert slots dynamically after hydration.
    setSlots(['a', 'c', 'd'])
    flush()
    const reorderedInputs = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[data-slot-key]'),
    )
    expect(reorderedInputs.map((el) => el.getAttribute('data-slot-key'))).toEqual(['a', 'c', 'd'])
    expect(reorderedInputs.map((el) => el.value)).toEqual(['4', '5', '6'])

    dispose()
    container.remove()
  })

  it('hydrates ScrollArea cleanly, reconciles shared style ownership, and respects CSP nonce and disableStyleElements', () => {
    expect(snapshots.scrollAreaNonced).toContain('nonce="ssr-nonce"')
    expect(snapshots.scrollAreaDisabled).not.toContain('<style')

    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = snapshots.scrollAreaNonced

    const [showFirst, setShowFirst] = createSignal(true)
    const dispose = hydrate(() => ScrollAreaFixture({ showFirst, nonce: 'ssr-nonce' }), container)
    flush()

    // Post-hydration deduplication leaves a single nonced style tag.
    const stylesAfterHydrate = container.querySelectorAll('style')
    expect(stylesAfterHydrate).toHaveLength(1)
    expect(stylesAfterHydrate[0]?.getAttribute('nonce')).toBe('ssr-nonce')

    // Unmounting first owner transfers ownership to the remaining ScrollArea instance.
    setShowFirst(false)
    flush()
    expect(container.querySelectorAll('style')).toHaveLength(1)

    dispose()
    container.remove()
  })

  it('hydrates native Portal alongside sibling elements without mismatch and mounts portal on client', () => {
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = snapshots.portal

    const beforeBefore = container.querySelector('[data-testid="before"]')
    const afterBefore = container.querySelector('[data-testid="after"]')
    const triggerBefore = container.querySelector('[data-testid="portal-trigger"]')

    const dispose = hydrate(() => PortalFixture(), container)
    flush()

    expect(container.querySelector('[data-testid="before"]')).toBe(beforeBefore)
    expect(container.querySelector('[data-testid="after"]')).toBe(afterBefore)
    expect(container.querySelector('[data-testid="portal-trigger"]')).toBe(triggerBefore)
    expect(document.body.querySelector('[data-testid="hydrated-portal-content"]')).not.toBeNull()

    dispose()
    container.remove()
  })
})
