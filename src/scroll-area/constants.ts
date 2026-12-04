export const SCROLL_TIMEOUT = 500
export const MIN_THUMB_SIZE = 16
export const SCROLL_EDGE_TOLERANCE_PX = 1

export const DISABLE_SCROLLBAR_CLASS_NAME = 'base-ui-disable-scrollbar'
export const SCROLL_AREA_CONTENT_CLASS_NAME = 'base-ui-scroll-area-content'

export const DISABLE_SCROLLBAR_CSS = `.${DISABLE_SCROLLBAR_CLASS_NAME}{scrollbar-width:none}@supports not (scrollbar-width:none){.${DISABLE_SCROLLBAR_CLASS_NAME}::-webkit-scrollbar{display:none}}`

export const SCROLL_AREA_CONTENT_CSS = `@supports (-webkit-backdrop-filter:none){@layer{.${SCROLL_AREA_CONTENT_CLASS_NAME}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`
