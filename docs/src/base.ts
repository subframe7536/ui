const RAW_BASE = import.meta.env.BASE_URL || '/'

export const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`

export function withBase(path: string): string {
  if (!path.startsWith('/')) {
    return path
  }
  if (BASE_URL === '/') {
    return path
  }
  if (path === '/') {
    return BASE_URL
  }
  return `${BASE_URL}${path.slice(1)}`
}

export function stripBase(pathname: string): string {
  if (BASE_URL === '/') {
    return pathname || '/'
  }
  const prefix = BASE_URL.slice(0, -1)
  if (pathname === prefix || pathname === BASE_URL) {
    return '/'
  }
  if (pathname.startsWith(BASE_URL)) {
    return pathname.slice(prefix.length)
  }
  return pathname || '/'
}
