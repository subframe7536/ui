import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Form } from '../../form'
import { FileField } from '../index'

function createTestFile(name: string, size: number, type: string): File {
  return new File([new Uint8Array(size)], name, { type })
}

function selectFilesOnInput(input: HTMLInputElement, files: Array<File>): void {
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: files,
  })
  fireEvent.change(input)
}

describe('<FileField.Announcement />', () => {
  it('renders a visually hidden polite live region by default and announces file changes', () => {
    const fileA = createTestFile('a.png', 100, 'image/png')
    const fileB = createTestFile('b.png', 100, 'image/png')
    const badFile = createTestFile('bad.txt', 100, 'text/plain')

    render(() => (
      <Form data-testid="form">
        <FileField.Root multiple accept="image/*">
          <FileField.HiddenInput data-testid="input" />
          <FileField.Clear>Clear</FileField.Clear>
          <FileField.Announcement data-testid="announcement" />
          <FileField.ItemList>
            {(file) => (
              <FileField.Item file={file}>
                <FileField.ItemDelete aria-label={`Remove ${file.name}`}>x</FileField.ItemDelete>
              </FileField.Item>
            )}
          </FileField.ItemList>
        </FileField.Root>
      </Form>
    ))
    flush()

    const announcement = screen.getByTestId('announcement')
    const input = screen.getByTestId('input') as HTMLInputElement

    expect(announcement.getAttribute('role')).toBe('status')
    expect(announcement.getAttribute('aria-live')).toBe('polite')
    expect(announcement.getAttribute('aria-atomic')).toBe('true')
    expect(announcement.hasAttribute('data-empty')).toBe(true)
    expect(announcement.textContent).toBe('')
    expect(announcement.style.position).toBe('fixed')

    // Adding a single file
    selectFilesOnInput(input, [fileA])
    expect(announcement.hasAttribute('data-empty')).toBe(false)
    expect(announcement.textContent).toBe('Added a.png.')

    // Adding and rejecting in the same batch
    selectFilesOnInput(input, [fileB, badFile])
    expect(announcement.textContent).toBe('Added b.png. 1 file rejected.')

    // Removing a single file
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.png' }))
    expect(announcement.textContent).toBe('Removed a.png.')

    // Clearing all files
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(announcement.textContent).toBe('Cleared 1 file.')

    // Adding then resetting via form
    selectFilesOnInput(input, [fileA, fileB])
    expect(announcement.textContent).toBe('Added 2 files.')
    fireEvent.reset(screen.getByTestId('form'))
    expect(announcement.textContent).toBe('Reset file selection.')
  })

  it('supports custom getAnnouncement, null suppression, visuallyHidden={false}, and function children', () => {
    const fileA = createTestFile('report.pdf', 100, 'application/pdf')
    const fileB = createTestFile('notes.txt', 100, 'text/plain')

    render(() => (
      <FileField.Root
        multiple
        accept=".pdf"
        getAnnouncement={(event) => {
          if (event.type === 'reject') {
            return null
          }
          if (event.type === 'add') {
            return `Uploaded ${event.files.length} file(s)`
          }
          if (event.type === 'clear') {
            return `Cleared ${event.clearedCount} file(s)`
          }
          return null
        }}
      >
        <FileField.HiddenInput data-testid="input" />
        <FileField.Clear>Clear</FileField.Clear>
        <FileField.Announcement data-testid="announcement" visuallyHidden={false}>
          {(message, event) => (
            <span data-testid="custom-msg" data-type={event?.type ?? 'none'}>
              {message}
            </span>
          )}
        </FileField.Announcement>
      </FileField.Root>
    ))
    flush()

    const announcement = screen.getByTestId('announcement')
    const input = screen.getByTestId('input') as HTMLInputElement

    expect(announcement.style.position).toBe('')
    expect(screen.getByTestId('custom-msg').getAttribute('data-type')).toBe('none')

    selectFilesOnInput(input, [fileA])
    expect(screen.getByTestId('custom-msg').textContent).toBe('Uploaded 1 file(s)')
    expect(screen.getByTestId('custom-msg').getAttribute('data-type')).toBe('add')

    // Returning null suppresses the announcement (leaves previous text untouched)
    selectFilesOnInput(input, [fileB])
    expect(screen.getByTestId('custom-msg').textContent).toBe('Uploaded 1 file(s)')
    expect(screen.getByTestId('custom-msg').getAttribute('data-type')).toBe('add')

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(screen.getByTestId('custom-msg').textContent).toBe('Cleared 1 file(s)')
    expect(screen.getByTestId('custom-msg').getAttribute('data-type')).toBe('clear')
  })

  it('does not announce when onValueChange cancels the update', () => {
    const file = createTestFile('blocked.txt', 100, 'text/plain')

    render(() => (
      <FileField.Root
        onValueChange={(_files, details) => {
          details.cancel()
        }}
      >
        <FileField.HiddenInput data-testid="input" />
        <FileField.Announcement data-testid="announcement" />
      </FileField.Root>
    ))
    flush()

    selectFilesOnInput(screen.getByTestId('input') as HTMLInputElement, [file])
    expect(screen.getByTestId('announcement').textContent).toBe('')
    expect(screen.getByTestId('announcement').hasAttribute('data-empty')).toBe(true)
  })

  it('throws when rendered outside FileField.Root', () => {
    expect(() => {
      render(() => <FileField.Announcement />)
    }).toThrow('FileFieldRootContext is missing')
  })
})
