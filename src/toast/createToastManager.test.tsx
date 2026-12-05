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

    it('returns a unique generated toast id when id is omitted', () => {
      const toastManager = Toast.createToastManager()
      const id1 = toastManager.add({ title: 'one' })
      const id2 = toastManager.add({ title: 'two' })
      expect(typeof id1).toBe('string')
      expect(id1.length).toBeGreaterThan(0)
      expect(id1).not.toBe(id2)
    })

    it('returns the custom id when id is explicitly provided', () => {
      const toastManager = Toast.createToastManager()
      const id = toastManager.add({ id: 'custom-id', title: 'custom' })
      expect(id).toBe('custom-id')
    })

    it('does not auto-dismiss when timeout is 0', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({ title: 'sticky', timeout: 0 })
      flush()

      vi.advanceTimersByTime(60_000)
      flush()
      expect(screen.getByTestId('title').textContent).toBe('sticky')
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

    it('supports custom typed data, type, description, and priority', () => {
      const toastManager = Toast.createToastManager<{ code: number }>()

      function CustomList() {
        const manager = Toast.useToastManager<{ code: number }>()
        return (
          <For each={manager.toasts}>
            {(t) => (
              <Toast.Root toast={t} data-testid="root">
                <Toast.Title data-testid="title" />
                <Toast.Description data-testid="description" />
                <span data-testid="code">{t.data?.code}</span>
              </Toast.Root>
            )}
          </For>
        )
      }

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <CustomList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({
        title: 'Error',
        description: 'Request failed',
        type: 'error',
        priority: 'high',
        data: { code: 503 },
      })
      flush()

      expect(screen.getByTestId('root').getAttribute('data-type')).toBe('error')
      expect(screen.getByTestId('root').getAttribute('role')).toBe('alertdialog')
      expect(screen.getByTestId('title').textContent).toBe('Error')
      expect(screen.getByTestId('description').textContent).toBe('Request failed')
      expect(screen.getByTestId('code').textContent).toBe('503')
    })

    it('prepends newest toasts to the front of the list', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({ title: 'first' })
      toastManager.add({ title: 'second' })
      flush()

      const titles = screen.getAllByTestId('title').map((el) => el.textContent)
      expect(titles).toEqual(['second', 'first'])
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
              void toastManager.promise(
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
              void toastManager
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

    it('supports function options for success and error receiving resolved value or rejection error', async () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const res = await toastManager.promise(Promise.resolve({ count: 3 }), {
        loading: { title: 'Loading', description: 'Working...' },
        success: (val) => ({ title: 'Done', description: `Loaded ${val.count} items` }),
        error: () => 'Failed',
      })
      flush()

      expect(res).toEqual({ count: 3 })
      expect(screen.getByTestId('title').textContent).toBe('Done')
      expect(screen.getByTestId('description').textContent).toBe('Loaded 3 items')
      expect(screen.getByTestId('root').getAttribute('data-type')).toBe('success')

      toastManager.close()
      flush()

      await expect(
        toastManager.promise(Promise.reject(new Error('timeout')), {
          loading: 'Loading...',
          success: 'OK',
          error: (err: Error) => ({ title: 'Err', description: `Reason: ${err.message}` }),
        }),
      ).rejects.toThrow(/timeout/)
      flush()

      expect(screen.getByTestId('title').textContent).toBe('Err')
      expect(screen.getByTestId('description').textContent).toBe('Reason: timeout')
      expect(screen.getByTestId('root').getAttribute('data-type')).toBe('error')
    })

    it('does not auto-dismiss while promise is still pending', async () => {
      const toastManager = Toast.createToastManager()
      let resolveFn: ((v: string) => void) | undefined

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={1000}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const p = new Promise<string>((resolve) => {
        resolveFn = resolve
      })
      const handled = toastManager.promise(p, {
        loading: 'Still loading',
        success: 'Finished',
        error: 'Failed',
      })
      flush()

      vi.advanceTimersByTime(10_000)
      flush()
      expect(screen.getByTestId('description').textContent).toBe('Still loading')

      resolveFn?.('ok')
      await handled
      flush()
      expect(screen.getByTestId('description').textContent).toBe('Finished')

      vi.advanceTimersByTime(1000)
      flush()
      expect(screen.queryByTestId('root')).toBeNull()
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
              void toastManager.promise(p, {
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

    it('does not reopen a dismissed promise toast when it rejects', async () => {
      const toastManager = Toast.createToastManager()
      let rejectPromise: ((reason: Error) => void) | undefined

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const p = new Promise<string>((_resolve, reject) => {
        rejectPromise = reject
      })
      const handled = toastManager.promise(p, {
        loading: 'loading',
        success: 'success',
        error: 'error',
      })
      flush()

      toastManager.close()
      flush()

      rejectPromise?.(new Error('boom'))
      await handled.catch(() => {})
      flush()

      expect(screen.queryByTestId('root')).toBeNull()
    })

    it('returns the original promise when no provider is subscribed', async () => {
      const toastManager = Toast.createToastManager()
      const original = Promise.resolve(42)
      const returned = toastManager.promise(original, {
        loading: 'loading',
        success: 'success',
        error: 'error',
      })
      expect(returned).toBe(original)
      await expect(returned).resolves.toBe(42)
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

    it('clears an active timer when updating timeout to 0 or type to loading', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const id = toastManager.add({ title: 'timed', timeout: 1000 })
      flush()

      vi.advanceTimersByTime(500)
      toastManager.update(id, { timeout: 0 })
      flush()

      vi.advanceTimersByTime(5000)
      flush()
      expect(screen.getByTestId('title').textContent).toBe('timed')

      toastManager.update(id, { timeout: 1000 })
      flush()
      toastManager.update(id, { type: 'loading' })
      flush()

      vi.advanceTimersByTime(5000)
      flush()
      expect(screen.getByTestId('title').textContent).toBe('timed')
    })

    it('ignores updates for unknown toast ids', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({ id: 'known', title: 'Known' })
      flush()

      toastManager.update('unknown', { title: 'Ignored' })
      flush()

      expect(screen.getByTestId('title').textContent).toBe('Known')
    })
  })

  describe('close', () => {
    it('closes a specific toast by id while leaving others open', () => {
      const toastManager = Toast.createToastManager()
      const onClose1 = vi.fn<(...args: Array<any>) => any>()
      const onRemove1 = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const id1 = toastManager.add({ title: 'one', onClose: onClose1, onRemove: onRemove1 })
      toastManager.add({ title: 'two' })
      flush()

      toastManager.close(id1)
      flush()

      expect(onClose1).toHaveBeenCalledTimes(1)
      expect(onRemove1).toHaveBeenCalledTimes(1)
      expect(screen.getAllByTestId('title').map((el) => el.textContent)).toEqual(['two'])
    })

    it('closes all toasts when called without an id', () => {
      const toastManager = Toast.createToastManager()
      const onClose1 = vi.fn<(...args: Array<any>) => any>()
      const onClose2 = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({ title: 'one', onClose: onClose1 })
      toastManager.add({ title: 'two', onClose: onClose2 })
      flush()

      toastManager.close()
      flush()

      expect(screen.queryByTestId('root')).toBeNull()
      expect(onClose1).toHaveBeenCalledTimes(1)
      expect(onClose2).toHaveBeenCalledTimes(1)
    })

    it('avoids duplicate onClose calls when closing recursively from onClose', () => {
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

    it('is a no-op when closing a non-existent toast id', () => {
      const toastManager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={toastManager} timeout={0}>
          <Toast.Viewport>
            <ToastList />
          </Toast.Viewport>
        </Toast.Provider>
      ))

      toastManager.add({ title: 'stays' })
      flush()

      toastManager.close('missing-id')
      flush()

      expect(screen.getByTestId('title').textContent).toBe('stays')
    })
  })
})
