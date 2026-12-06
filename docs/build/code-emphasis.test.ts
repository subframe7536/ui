import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { hasDisplayCommentsMeta, preprocessCodeEmphasis } from './code-emphasis.ts'
import { highlightCode } from './shiki.ts'

describe('code-emphasis preprocessing', () => {
  it('supports single-line @highlight in JS/TS, JSX, CSS, HTML, and bash comments', () => {
    const code = [
      '// @highlight',
      'const a = 1',
      'const b = 2 // @highlight',
      '{/* @highlight */}',
      '<div />',
      '/* @highlight */',
      '.foo { color: red; }',
      '<!-- @highlight -->',
      '<span>hi</span>',
      '# @highlight',
      'pnpm add @subf/ui',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(
      result.code,
      [
        'const a = 1',
        'const b = 2',
        '<div />',
        '.foo { color: red; }',
        '<span>hi</span>',
        'pnpm add @subf/ui',
      ].join('\n'),
    )

    for (let line = 1; line <= 6; line += 1) {
      const meta = result.emphasizedLines.get(line)
      assert.equal(meta?.lineHighlight, true)
      assert.equal(meta?.strong, false)
      assert.equal(meta?.position, 'single')
    }
  })

  it('supports @highlight descriptions and strong emphasis with trailing !', () => {
    const code = [
      '// @highlight "track counter state"',
      'const [count, setCount] = createSignal(0)',
      'const apiKey = env.API_KEY // @highlight "must provide API key!"',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(
      result.code,
      ['const [count, setCount] = createSignal(0)', 'const apiKey = env.API_KEY'].join('\n'),
    )
    assert.equal(result.emphasizedLines.get(1)?.lineHighlight, true)
    assert.equal(result.emphasizedLines.get(1)?.strong, false)
    assert.equal(result.emphasizedLines.get(1)?.description, 'Track counter state')
    assert.equal(result.emphasizedLines.get(2)?.lineHighlight, true)
    assert.equal(result.emphasizedLines.get(2)?.strong, true)
    assert.equal(result.emphasizedLines.get(2)?.description, 'Must provide API key')
  })

  it('supports @highlight-start / @highlight-end ranges and promotes nested highlights to strong', () => {
    const code = [
      '<Menu.Root>',
      '  {/* @highlight-start */}',
      '  <Menu.SubmenuRoot>',
      '    {/* @highlight */}',
      '    <Menu.SubmenuTrigger />',
      '  </Menu.SubmenuRoot>',
      '  {/* @highlight-end */}',
      '</Menu.Root>',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(
      result.code,
      [
        '<Menu.Root>',
        '  <Menu.SubmenuRoot>',
        '    <Menu.SubmenuTrigger />',
        '  </Menu.SubmenuRoot>',
        '</Menu.Root>',
      ].join('\n'),
    )

    assert.equal(result.emphasizedLines.get(1), undefined)
    assert.equal(result.emphasizedLines.get(2)?.strong, false)
    assert.equal(result.emphasizedLines.get(2)?.position, 'start')
    assert.equal(result.emphasizedLines.get(3)?.strong, true)
    assert.equal(result.emphasizedLines.get(3)?.containingRangeDepth, 2)
    assert.equal(result.emphasizedLines.get(4)?.strong, false)
    assert.equal(result.emphasizedLines.get(4)?.position, 'end')
    assert.equal(result.emphasizedLines.get(5), undefined)
  })

  it('stacks standalone @highlight and @highlight-text onto the same target line', () => {
    const code = [
      '// @highlight',
      '// @highlight-text "handle={demoMenu}"',
      '<Menu.Trigger handle={demoMenu}>Actions</Menu.Trigger>',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(result.code, '<Menu.Trigger handle={demoMenu}>Actions</Menu.Trigger>')
    assert.equal(result.emphasizedLines.get(1)?.lineHighlight, true)
    assert.equal(result.emphasizedLines.get(1)?.strong, false)
    assert.deepEqual(result.emphasizedLines.get(1)?.highlightTexts, ['handle={demoMenu}'])
  })

  it('supports multiple quoted strings in @highlight-text and no-space //@highlight-text', () => {
    const code = [
      '{/* @highlight-text "nativeButton" "render={<button />}" */}',
      '<Checkbox.Root nativeButton render={<button />} />',
      'forwardedRef: HTMLElement, //@highlight-text "forwardedRef"',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(
      result.code,
      ['<Checkbox.Root nativeButton render={<button />} />', 'forwardedRef: HTMLElement,'].join(
        '\n',
      ),
    )
    assert.deepEqual(result.emphasizedLines.get(1)?.highlightTexts, [
      'nativeButton',
      'render={<button />}',
    ])
    assert.equal(result.emphasizedLines.get(1)?.lineHighlight, false)
    assert.deepEqual(result.emphasizedLines.get(2)?.highlightTexts, ['forwardedRef'])
  })

  it('supports @focus, @focus-start/@focus-end, @padding, and @min', () => {
    const code = [
      'line 1',
      'line 2',
      'line 3',
      '// @focus @padding 1',
      'line 4',
      'line 5',
      'line 6',
    ].join('\n')

    const result = preprocessCodeEmphasis(code)
    assert.equal(
      result.code,
      ['line 1', 'line 2', 'line 3', 'line 4', 'line 5', 'line 6'].join('\n'),
    )
    assert.equal(result.emphasizedLines.get(4)?.lineHighlight, false)
    assert.equal(result.emphasizedLines.get(4)?.focus, true)
    assert.deepEqual(
      [...result.focusedVisibleLines].sort((a, b) => a - b),
      [3, 4, 5],
    )

    const minCode = [
      'line 1',
      'line 2',
      'line 3',
      '// @highlight @focus @min 4',
      'line 4',
      'line 5',
      'line 6',
    ].join('\n')
    const minResult = preprocessCodeEmphasis(minCode)
    assert.equal(minResult.emphasizedLines.get(4)?.lineHighlight, true)
    assert.equal(minResult.focusedVisibleLines.size, 4)
    assert.equal(minResult.focusedVisibleLines.has(4), true)
  })

  it('preserves comments when displayComments is enabled while still mapping targets', () => {
    const code = ['// @highlight', '// @highlight-text "demo"', 'const demo = 1'].join('\n')

    assert.equal(hasDisplayCommentsMeta('title="Example" displayComments'), true)
    assert.equal(hasDisplayCommentsMeta('title="Example"'), false)

    const result = preprocessCodeEmphasis(code, { displayComments: true })
    assert.equal(result.code, code)
    assert.equal(result.emphasizedLines.get(1), undefined)
    assert.equal(result.emphasizedLines.get(2), undefined)
    assert.equal(result.emphasizedLines.get(3)?.lineHighlight, true)
    assert.deepEqual(result.emphasizedLines.get(3)?.highlightTexts, ['demo'])
  })
})

describe('shiki highlightCode integration', () => {
  it('renders data-hl, strong data-hl, and tiered <mark> elements while stripping directive comments', async () => {
    const code = [
      'const demoMenu = Menu.createHandle()',
      '',
      '// @highlight',
      '// @highlight-text "handle={demoMenu}"',
      '<Menu.Trigger handle={demoMenu}>Actions</Menu.Trigger>',
      '',
      '/* @highlight-start */',
      '<Menu.SubmenuRoot>',
      '  {/* @highlight */}',
      '  {/* @highlight-text "SubmenuTrigger" */}',
      '  <Menu.SubmenuTrigger />',
      '</Menu.SubmenuRoot>',
      '/* @highlight-end */',
      '',
      '{({ payload }) => ( // @highlight-text "payload"',
    ].join('\n')

    const { html, code: cleanCode } = await highlightCode(code, 'tsx')

    assert.equal(cleanCode.includes('@highlight'), false)
    assert.equal(html.includes('@highlight'), false)
    assert.equal(html.includes('data-hl=""'), true)
    assert.match(html, /<mark[^>]*data-hl=""[^>]*>/)
    assert.equal(html.includes('data-hl="strong"'), true)
    assert.match(html, /<mark[^>]*data-hl="strong"[^>]*>SubmenuTrigger<\/mark>/)
    assert.match(html, /<mark(?![^>]*data-hl)[^>]*>payload<\/mark>/)
  })

  it('highlights CSS custom properties and data attributes across tokens', async () => {
    const css = [
      '.Toast {',
      '  transform: translateX(var(--toast-swipe-movement-x)) /* @highlight-text "--toast-swipe-movement-x" */',
      '    /* @highlight-text "--toast-swipe-movement-y" */',
      '    translateY(var(--toast-swipe-movement-y));',
      '}',
    ].join('\n')

    const { html, code: cleanCode } = await highlightCode(css, 'css')
    assert.equal(cleanCode.includes('@highlight-text'), false)
    assert.equal(html.includes('@highlight-text'), false)
    assert.equal(html.includes('<mark'), true)
    assert.equal(html.includes('--toast-swipe-movement-x'), true)
    assert.equal(html.includes('--toast-swipe-movement-y'), true)
  })

  it('emits data-has-focus and data-focus-visible for @focus directives', async () => {
    const code = [
      'const a = 1',
      '// @focus-start @padding 0',
      'const b = 2',
      '// @focus-end',
      'const c = 3',
    ].join('\n')

    const { html } = await highlightCode(code, 'ts')
    assert.equal(html.includes('data-has-focus=""'), true)
    assert.equal(html.includes('data-focus-visible=""'), true)
  })
})
