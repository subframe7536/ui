/// <reference types="solid-file-router/client" />

import { createFileRouter } from 'solid-file-router'
import type { FileRouterOptions } from 'solid-file-router'

import { BASE_URL } from './base'

export const Router = createFileRouter({
  router: {
    base: import.meta.env.SSR ? '/' : BASE_URL,
  } as FileRouterOptions['router'],
})
