import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Fieldset } from '../../fieldset'
import { Form } from '../../form'
import { FileField } from '../index'

function createTestFile(
  name: string,
  size: number,
  type: string,
  lastModified = 1_700_000_000_000,
): File {
  const content = new Uint8Array(size)
  return new File([content], name, { type, lastModified })
}

function selectFilesOnInput(input: HTMLInputElement, files: Array<File>): void {
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: files,
  })
  fireEvent.change(input)
}

describe('<FileField.Root />', () => {
  describe('file selection via input and trigger', () => {
    it('selects a file via HiddenInput and updates state and data attributes', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const file = createTestFile('resume.pdf', 2048, 'application/pdf')

      render(() => (
        <FileField.Root data-testid="root" onValueChange={onValueChange}>
          <FileField.Trigger>Choose file</FileField.Trigger>
          <FileField.HiddenInput data-testid="input" />
          <FileField.ItemList data-testid="list">
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                    <FileField.ItemSize />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const root = screen.getByTestId('root')
      const input = screen.getByTestId('input') as HTMLInputElement

      expect(root.hasAttribute('data-empty')).toBe(true)
      expect(input.type).toBe('file')

      selectFilesOnInput(input, [file])

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0]?.[0]).toEqual([file])
      expect(onValueChange.mock.calls[0]?.[1].reason).toBe('input-change')
      expect(root.hasAttribute('data-empty')).toBe(false)
      expect(screen.getByText('resume.pdf')).toBeTruthy()
      expect(screen.getByText('2 KB')).toBeTruthy()
    })

    it('opens the hidden input when Trigger is clicked', () => {
      render(() => (
        <FileField.Root>
          <FileField.Trigger>Upload</FileField.Trigger>
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const input = screen.getByTestId('input') as HTMLInputElement
      const clickSpy = vi.spyOn(input, 'click')

      fireEvent.click(screen.getByRole('button', { name: 'Upload' }))
      expect(clickSpy).toHaveBeenCalledTimes(1)
    })

    it('replaces the file in single-file mode and appends in multiple mode', () => {
      const fileA = createTestFile('a.txt', 10, 'text/plain')
      const fileB = createTestFile('b.txt', 20, 'text/plain')

      const single = render(() => (
        <FileField.Root>
          <FileField.HiddenInput data-testid="single-input" />
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const singleInput = screen.getByTestId('single-input') as HTMLInputElement
      selectFilesOnInput(singleInput, [fileA])
      expect(screen.getByText('a.txt')).toBeTruthy()

      selectFilesOnInput(singleInput, [fileB])
      expect(screen.queryByText('a.txt')).toBeNull()
      expect(screen.getByText('b.txt')).toBeTruthy()
      single.unmount()

      render(() => (
        <FileField.Root multiple>
          <FileField.HiddenInput data-testid="multi-input" />
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const multiInput = screen.getByTestId('multi-input') as HTMLInputElement
      selectFilesOnInput(multiInput, [fileA])
      selectFilesOnInput(multiInput, [fileB])
      expect(screen.getByText('a.txt')).toBeTruthy()
      expect(screen.getByText('b.txt')).toBeTruthy()
    })

    it('supports controlled value updates', () => {
      const fileA = createTestFile('a.txt', 10, 'text/plain')
      const fileB = createTestFile('b.txt', 20, 'text/plain')
      const [files, setFiles] = createSignal<Array<File>>([fileA])

      render(() => (
        <FileField.Root value={files()} onValueChange={(next) => setFiles(next)}>
          <FileField.HiddenInput data-testid="input" />
          <FileField.Clear>Clear</FileField.Clear>
          <FileField.ItemList>
            {(list) => (
              <For each={list}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      expect(screen.getByText('a.txt')).toBeTruthy()
      selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [fileB])
      expect(screen.getByText('b.txt')).toBeTruthy()
      expect(files()).toEqual([fileB])

      fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
      expect(files()).toEqual([])
      expect(screen.queryByText('b.txt')).toBeNull()
    })
  })

  describe('validation and rejections', () => {
    it('validates accept MIME wildcards, exact MIME types, and file extensions', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const onFileReject = vi.fn<NonNullable<FileField.Root.Props['onFileReject']>>()

      render(() => (
        <FileField.Root
          multiple
          accept={['image/*', '.pdf']}
          onValueChange={onValueChange}
          onFileReject={onFileReject}
        >
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const input = screen.getByTestId('input') as HTMLInputElement
      expect(input.getAttribute('accept')).toBe('image/*,.pdf')

      const png = createTestFile('photo.png', 500, 'image/png')
      const pdf = createTestFile('doc.pdf', 500, 'application/pdf')
      const txt = createTestFile('notes.txt', 500, 'text/plain')

      selectFilesOnInput(input, [png, pdf, txt])

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0]?.[0]).toEqual([png, pdf])
      expect(onFileReject).toHaveBeenCalledTimes(1)
      expect(onFileReject.mock.calls[0]?.[0]).toEqual([{ file: txt, reason: 'file-invalid-type' }])
    })

    it('validates minSize and maxSize constraints', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const onFileReject = vi.fn<NonNullable<FileField.Root.Props['onFileReject']>>()

      render(() => (
        <FileField.Root
          multiple
          minSize={100}
          maxSize={1000}
          onValueChange={onValueChange}
          onFileReject={onFileReject}
        >
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const tiny = createTestFile('tiny.txt', 50, 'text/plain')
      const ok = createTestFile('ok.txt', 500, 'text/plain')
      const huge = createTestFile('huge.txt', 2000, 'text/plain')

      selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [tiny, ok, huge])

      expect(onValueChange.mock.calls[0]?.[0]).toEqual([ok])
      expect(onFileReject.mock.calls[0]?.[0]).toEqual([
        { file: tiny, reason: 'file-too-small' },
        { file: huge, reason: 'file-too-large' },
      ])
    })

    it('enforces maxFiles limit', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const onFileReject = vi.fn<NonNullable<FileField.Root.Props['onFileReject']>>()

      render(() => (
        <FileField.Root
          multiple
          maxFiles={2}
          onValueChange={onValueChange}
          onFileReject={onFileReject}
        >
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const f1 = createTestFile('1.txt', 10, 'text/plain')
      const f2 = createTestFile('2.txt', 20, 'text/plain')
      const f3 = createTestFile('3.txt', 30, 'text/plain')

      selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [f1, f2, f3])

      expect(onValueChange.mock.calls[0]?.[0]).toEqual([f1, f2])
      expect(onFileReject.mock.calls[0]?.[0]).toEqual([{ file: f3, reason: 'too-many-files' }])
    })

    it('rejects duplicate files by default and allows them when allowDuplicates is true', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const onFileReject = vi.fn<NonNullable<FileField.Root.Props['onFileReject']>>()
      const f1 = createTestFile('dup.txt', 100, 'text/plain', 1000)
      const f1Copy = createTestFile('dup.txt', 100, 'text/plain', 1000)

      const first = render(() => (
        <FileField.Root multiple onValueChange={onValueChange} onFileReject={onFileReject}>
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const input = screen.getByTestId('input') as HTMLInputElement
      selectFilesOnInput(input, [f1])
      selectFilesOnInput(input, [f1Copy])

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onFileReject).toHaveBeenCalledTimes(1)
      expect(onFileReject.mock.calls[0]?.[0]).toEqual([{ file: f1Copy, reason: 'duplicate' }])
      first.unmount()

      const onValueChange2 = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      render(() => (
        <FileField.Root multiple allowDuplicates onValueChange={onValueChange2}>
          <FileField.HiddenInput data-testid="input-2" />
        </FileField.Root>
      ))
      flush()

      const input2 = screen.getByTestId('input-2') as HTMLInputElement
      selectFilesOnInput(input2, [f1])
      selectFilesOnInput(input2, [f1Copy])

      expect(onValueChange2).toHaveBeenCalledTimes(2)
      expect(onValueChange2.mock.calls[1]?.[0]).toEqual([f1, f1Copy])
    })

    it('supports custom validate callback returning a message', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const onFileReject = vi.fn<NonNullable<FileField.Root.Props['onFileReject']>>()

      render(() => (
        <FileField.Root
          multiple
          validate={(file) => (file.name.includes('secret') ? 'Filename not allowed' : null)}
          onValueChange={onValueChange}
          onFileReject={onFileReject}
        >
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const bad = createTestFile('secret.txt', 10, 'text/plain')
      const good = createTestFile('public.txt', 10, 'text/plain')

      selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [bad, good])

      expect(onValueChange.mock.calls[0]?.[0]).toEqual([good])
      expect(onFileReject.mock.calls[0]?.[0]).toEqual([
        { file: bad, reason: 'custom', message: 'Filename not allowed' },
      ])
    })
  })

  describe('itemDelete, Clear, cancelation, and preventBaseUIHandler', () => {
    it('removes a single item via ItemDelete and clears all via Clear', () => {
      const f1 = createTestFile('one.txt', 10, 'text/plain')
      const f2 = createTestFile('two.txt', 20, 'text/plain')
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()

      render(() => (
        <FileField.Root multiple defaultValue={[f1, f2]} onValueChange={onValueChange}>
          <FileField.Clear>Clear all</FileField.Clear>
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                    <FileField.ItemDelete aria-label={`Remove ${f.name}`}>x</FileField.ItemDelete>
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const clearBtn = screen.getByRole('button', { name: 'Clear all' }) as HTMLButtonElement
      expect(clearBtn.disabled).toBe(false)

      fireEvent.click(screen.getByRole('button', { name: 'Remove one.txt' }))
      expect(onValueChange).toHaveBeenLastCalledWith(
        [f2],
        expect.objectContaining({ reason: 'item-delete' }),
      )
      expect(screen.queryByText('one.txt')).toBeNull()
      expect(screen.getByText('two.txt')).toBeTruthy()

      fireEvent.click(clearBtn)
      expect(onValueChange).toHaveBeenLastCalledWith(
        [],
        expect.objectContaining({ reason: 'clear-press' }),
      )
      expect(screen.queryByText('two.txt')).toBeNull()
      expect(clearBtn.disabled).toBe(true)
      expect(clearBtn.hasAttribute('data-empty')).toBe(true)
    })

    it('respects eventDetails.cancel() in onValueChange', () => {
      const f1 = createTestFile('keep.txt', 10, 'text/plain')

      render(() => (
        <FileField.Root
          defaultValue={[f1]}
          onValueChange={(_files, eventDetails) => {
            eventDetails.cancel()
          }}
        >
          <FileField.Clear>Clear</FileField.Clear>
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemName />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
      expect(screen.getByText('keep.txt')).toBeTruthy()
    })

    it('respects event.preventBaseUIHandler() on Clear and Trigger', () => {
      const f1 = createTestFile('keep.txt', 10, 'text/plain')
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()

      render(() => (
        <FileField.Root defaultValue={[f1]} onValueChange={onValueChange}>
          <FileField.Trigger
            onClick={(event) => {
              event.preventBaseUIHandler()
            }}
          >
            Pick
          </FileField.Trigger>
          <FileField.HiddenInput data-testid="input" />
          <FileField.Clear
            onClick={(event) => {
              event.preventBaseUIHandler()
            }}
          >
            Clear
          </FileField.Clear>
        </FileField.Root>
      ))
      flush()

      const input = screen.getByTestId('input') as HTMLInputElement
      const clickSpy = vi.spyOn(input, 'click')

      fireEvent.click(screen.getByRole('button', { name: 'Pick' }))
      expect(clickSpy).not.toHaveBeenCalled()

      fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe('field, Fieldset, and Form integration', () => {
    it('integrates with Field.Root, Field.Label, and Fieldset.Root disabled state', () => {
      render(() => (
        <Fieldset.Root disabled>
          <Field.Root name="avatar">
            <Field.Label>Avatar</Field.Label>
            <FileField.Root data-testid="root">
              <FileField.Trigger>Upload</FileField.Trigger>
              <FileField.HiddenInput data-testid="input" />
            </FileField.Root>
          </Field.Root>
        </Fieldset.Root>
      ))
      flush()

      const root = screen.getByTestId('root')
      const input = screen.getByTestId('input') as HTMLInputElement
      const label = screen.getByText('Avatar') as HTMLLabelElement
      const trigger = screen.getByRole('button', { name: 'Upload' }) as HTMLButtonElement

      expect(root.hasAttribute('data-disabled')).toBe(true)
      expect(input.disabled).toBe(true)
      expect(input.name).toBe('avatar')
      expect(label.htmlFor).toBe(input.id)
      expect(trigger.disabled).toBe(true)
    })

    it('resets selected files to defaultValue on native form reset', () => {
      const initial = createTestFile('initial.txt', 10, 'text/plain')
      const added = createTestFile('added.txt', 20, 'text/plain')
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()

      render(() => (
        <Form data-testid="form">
          <Field.Root name="docs">
            <FileField.Root multiple defaultValue={[initial]} onValueChange={onValueChange}>
              <FileField.HiddenInput data-testid="input" />
              <FileField.ItemList>
                {(files) => (
                  <For each={files}>
                    {(f) => (
                      <FileField.Item file={f}>
                        <FileField.ItemName />
                      </FileField.Item>
                    )}
                  </For>
                )}
              </FileField.ItemList>
            </FileField.Root>
          </Field.Root>
        </Form>
      ))
      flush()

      selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [added])
      expect(screen.getByText('added.txt')).toBeTruthy()

      fireEvent.reset(screen.getByTestId('form'))
      expect(onValueChange).toHaveBeenLastCalledWith(
        [initial],
        expect.objectContaining({ reason: 'form-reset' }),
      )
      expect(screen.getByText('initial.txt')).toBeTruthy()
      expect(screen.queryByText('added.txt')).toBeNull()
    })
  })

  describe('render, class, style, and ref composition', () => {
    it('supports function render, function class, function style, and ref on Root', () => {
      let rootNode: HTMLElement | undefined

      render(() => (
        <FileField.Root
          ref={(el) => {
            rootNode = el
          }}
          render={(props, state) => <section {...props} data-custom-empty={String(state.empty)} />}
          class={(state) => (state.empty ? 'is-empty' : 'has-files')}
          style={(state) => ({ opacity: state.disabled ? '0.5' : '1' })}
        >
          <FileField.HiddenInput />
        </FileField.Root>
      ))
      flush()

      expect(rootNode?.tagName).toBe('SECTION')
      expect(rootNode?.getAttribute('data-custom-empty')).toBe('true')
      expect(rootNode?.className).toContain('is-empty')
      expect(rootNode?.style.opacity).toBe('1')
    })
  })
})
