import { resetErrorHalt } from 'solid-js'
import { afterEach, vi } from 'vitest'

if (typeof globalThis.reportError === 'function') {
  vi.stubGlobal('reportError', () => {})
}
afterEach(() => resetErrorHalt())
