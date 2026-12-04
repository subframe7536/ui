import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { ToastObject } from './useToastManager'

import { Toast } from './index'

function ToastList() {
  const manager = Toast.useToastManager()
  return (
    <For each={manager.toasts}>
      {(toast) => (
        <Toast.Root toast={toast} data-testid="root">
          <Toast.Title data-testid="title" />
          <Toast.Description data-testid="description" />
          <Toast.Close aria-label="close-press" />
        </Toast.Root>
      )}
    </For>
  )
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('createToastManager', () => {
  describe('add', () => {
    it('adds a toast and auto-dismisses after default timeout', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button type="button" onClick={() => toastManager.add({ title: 'title' })}>
            add
          </button>
        </Toast.Provider>
      ))

      expect(screen.queryByTestId('title')).toBeNull()

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.queryByTestId('title')?.textContent).toBe('title')

      vi.advanceTimersByTime(5000)
      flush()
      expect(screen.queryByTestId('title')).toBeNull()
    })

    it('returns a toast id', () => {
      const toastManager = Toast.createToastManager()
      const toastId = toastManager.add({ title: 'title' })
      expect(typeof toastId).toBe('string')
      expect(toastId.length).toBeGreaterThan(0)
    })

    it('upserts a toast when adding with an existing id and resets timer', () => {
      const toastManager = Toast.createToastManager()
      let firstToastId = ''
      let secondToastId = ''

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              firstToastId = toastManager.add({ id: 'save', title: 'Saving…', timeout: 1000 })
            }}
          >
            add
          </button>
          <button
            type="button"
            onClick={() => {
              secondToastId = toastManager.add({ id: 'save', title: 'Saved', timeout: 1000 })
            }}
          >
            upsert
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.getByTestId('title').textContent).toBe('Saving…')
      expect(screen.queryAllByTestId('root')).toHaveLength(1)

      vi.advanceTimersByTime(900)
      flush()

      fireEvent.click(screen.getByRole('button', { name: 'upsert' }))
      flush()

      expect(firstToastId).toBe('save')
      expect(secondToastId).toBe('save')
      expect(screen.getByTestId('title').textContent).toBe('Saved')
      expect(screen.queryAllByTestId('root')).toHaveLength(1)

      vi.advanceTimersByTime(200)
      flush()
      expect(screen.queryByTestId('title')).not.toBeNull()

      vi.advanceTimersByTime(800)
      flush()
      expect(screen.queryByTestId('title')).toBeNull()
    })
  })

  describe('promise', () => {
    it('adds a loading toast and updates it on resolve and reject', async () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              toastManager.promise(
                new Promise((resolve) => {
                  setTimeout(() => resolve('ok'), 1000)
                }),
                { loading: 'loading', success: 'success', error: 'error' },
              )
            }}
          >
            resolve
          </button>
          <button
            type="button"
            onClick={() => {
              toastManager
                .promise(Promise.reject(new Error('fail')), {
                  loading: 'loading-err',
                  success: 'success',
                  error: 'error-msg',
                })
                .catch(() => {})
            }}
          >
            reject
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'resolve' }))
      flush()
      expect(screen.getByTestId('description').textContent).toBe('loading')

      await vi.advanceTimersByTimeAsync(1000)
      flush()
      expect(screen.getByTestId('description').textContent).toBe('success')

      vi.advanceTimersByTime(5000)
      flush()
      expect(screen.queryByTestId('description')).toBeNull()

      fireEvent.click(screen.getByRole('button', { name: 'reject' }))
      await Promise.resolve()
      await Promise.resolve()
      flush()
      expect(screen.getByTestId('description').textContent).toBe('error-msg')
    })

    it('does not reopen a dismissed promise toast when it resolves', async () => {
      const toastManager = Toast.createToastManager()
      let resolvePromise: ((value: string) => void) | undefined

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              const p = new Promise<string>((resolve) => {
                resolvePromise = resolve
              })
              toastManager.promise(p, {
                loading: 'loading',
                success: 'success',
                error: 'error',
              })
            }}
          >
            add
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.getByTestId('description').textContent).toBe('loading')

      fireEvent.click(screen.getByLabelText('close-press'))
      flush()
      resolvePromise?.('done')
      await Promise.resolve()
      await Promise.resolve()
      flush()

      expect(screen.queryByTestId('root')).toBeNull()
    })
  })

  describe('update', () => {
    it('updates a toast via object or updater function and resets timers', () => {
      const toastManager = Toast.createToastManager<{ count: number }>()
      let toastId = ''
      const updater = vi.fn<(...args: Array<any>) => any>(
        (prev: ToastObject<{ count: number }>) => ({
          title: `${String(prev.title)} updated`,
          data: { count: (prev.data?.count ?? 0) + 1 },
        }),
      )

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              toastId = toastManager.add({ title: 'title', timeout: 1000, data: { count: 1 } })
            }}
          >
            add
          </button>
          <button type="button" onClick={() => toastManager.update(toastId, updater)}>
            update-fn
          </button>
          <button type="button" onClick={() => toastManager.update(toastId, { timeout: 1000 })}>
            reset-timer
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.getByTestId('title').textContent).toBe('title')

      fireEvent.click(screen.getByRole('button', { name: 'update-fn' }))
      flush()
      expect(updater).toHaveBeenCalledTimes(1)
      expect(screen.getByTestId('title').textContent).toBe('title updated')

      vi.advanceTimersByTime(900)
      flush()
      fireEvent.click(screen.getByRole('button', { name: 'reset-timer' }))
      flush()

      vi.advanceTimersByTime(200)
      flush()
      expect(screen.queryByTestId('title')).not.toBeNull()

      vi.advanceTimersByTime(800)
      flush()
      expect(screen.queryByTestId('title')).toBeNull()
    })

    it('schedules a timer when updating a loading toast to a non-loading type', () => {
      const toastManager = Toast.createToastManager()
      let toastId = ''

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              toastId = toastManager.add({ title: 'loading', type: 'loading' })
            }}
          >
            add
          </button>
          <button
            type="button"
            onClick={() => {
              toastManager.update(toastId, { title: 'done', type: 'success', timeout: 1000 })
            }}
          >
            finish
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.getByTestId('title').textContent).toBe('loading')

      fireEvent.click(screen.getByRole('button', { name: 'finish' }))
      flush()
      expect(screen.getByTestId('title').textContent).toBe('done')

      vi.advanceTimersByTime(1000)
      flush()
      expect(screen.queryByTestId('title')).toBeNull()
    })
  })

  describe('close', () => {
    it('closes a specific toast, closes all toasts, and avoids duplicate onClose calls', () => {
      const toastManager = Toast.createToastManager()
      const onClose1 = vi.fn<(...args: Array<any>) => any>(() => {
        toastManager.close()
      })
      const onClose2 = vi.fn<(...args: Array<any>) => any>()
      let id1 = ''

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              id1 = toastManager.add({ title: 'toast 1', onClose: onClose1 })
              toastManager.add({ title: 'toast 2', onClose: onClose2 })
            }}
          >
            add
          </button>
          <button type="button" onClick={() => toastManager.close(id1)}>
            close-one
          </button>
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()
      expect(screen.queryAllByTestId('root')).toHaveLength(2)

      fireEvent.click(screen.getByRole('button', { name: 'close-one' }))
      flush()
      expect(screen.queryByTestId('root')).toBeNull()
      expect(onClose1).toHaveBeenCalledTimes(1)
      expect(onClose2).toHaveBeenCalledTimes(1)
    })
  })
})
